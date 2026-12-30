"use client";

import { ArrowDown, ArrowUp, Bot, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useReducedMotion } from "motion/react";

import { CHATBOT_CONFIG, QUICK_QUESTIONS } from "./chatbot.data";
import Link from "next/link";
import { MAX_HISTORY, type ChatResponse } from "@/lib/chatbot/types";
import { getSocialResponse } from "@/lib/chatbot/social";
import type { ChatMessage } from "./chatbot.types";

function createInitialMessage(): ChatMessage {
    return { id: "welcome", role: "assistant", content: CHATBOT_CONFIG.welcome };
}

type RevealingResponse = { content: string; visibleCharacters: number };

function MessageText({ content, visibleCharacters = content.length }: { content: string; visibleCharacters?: number }) {
    const paragraphs = content.split(/\n/);
    let remaining = visibleCharacters;

    return (
        <div className="space-y-1.5 wrap-break-word">
            {paragraphs.map((line, index) => {
                const visible = Math.max(0, Math.min(line.length, remaining));
                remaining -= line.length + 1;
                const prefix = line.match(/^\s*[-*]\s+/)?.[0] ?? "";
                if (!line.trim() || visible <= prefix.length) return null;

                let available = visible - prefix.length;
                const parts = line.slice(prefix.length).split(/(\*\*[^*]+\*\*|\(85\) (?:3467-5705|3108-5454))/g);

                return (
                    <p key={index} className={prefix ? "relative pl-3 whitespace-pre-wrap before:absolute before:left-0 before:content-['•']" : "whitespace-pre-wrap"}>
                        {parts.map((part, i) => {
                            const count = Math.max(0, Math.min(part.length, available));
                            available -= part.length;
                            if (!count) return null;

                            if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold">{part.slice(2, Math.min(part.length - 2, count))}</strong>;
                            if (count === part.length && visibleCharacters >= content.length && part === "(85) 3467-5705") return <Link key={i} href="https://wa.me/558534675705" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">{part}</Link>;
                            if (count === part.length && visibleCharacters >= content.length && part === "(85) 3108-5454") return <Link key={i} href="tel:+558531085454" className="font-semibold underline underline-offset-2">{part}</Link>;
                            return part.slice(0, count);
                        })}
                    </p>
                );
            })}
        </div>
    );
}

function revealResponse(content: string, signal: AbortSignal, onProgress: (value: RevealingResponse) => void): Promise<void> {
    return new Promise((resolve) => {
        if (signal.aborted) { resolve(); return; }

        const duration = Math.min(2600, Math.max(350, content.length * 7));
        const startedAt = performance.now();
        let timer: ReturnType<typeof setTimeout> | undefined;

        const finish = () => {
            if (timer !== undefined) clearTimeout(timer);
            signal.removeEventListener("abort", finish);
            resolve();
        };

        const tick = () => {
            if (signal.aborted) { finish(); return; }

            const progress = Math.min(1, (performance.now() - startedAt) / duration);
            const visibleCharacters = Math.min(content.length, Math.max(1, Math.floor(progress * content.length)));
            onProgress({ content, visibleCharacters });

            if (progress >= 1) { finish(); return; }
            timer = setTimeout(tick, 32);
        };

        signal.addEventListener("abort", finish, { once: true });
        tick();
    });
}

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [revealingResponse, setRevealingResponse] = useState<RevealingResponse | null>(null);
    const reduceMotion = useReducedMotion();

    const containerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const requestRef = useRef<AbortController | null>(null);

    useEffect(() => {
        if (!isOpen) return;

        const container = scrollRef.current;
        if (!container) return;
        if (revealingResponse || reduceMotion) container.scrollTop = container.scrollHeight;
        else container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }, [messages, isTyping, isOpen, revealingResponse, reduceMotion]);

    useEffect(() => {
        if (!isOpen) return;
        const element = containerRef.current;
        const viewport = window.visualViewport;
        const desktop = window.matchMedia("(pointer: fine) and (min-width: 640px)").matches;
        if (desktop) inputRef.current?.focus({ preventScroll: true });
        else closeRef.current?.focus({ preventScroll: true });

        const updateViewport = () => {
            if (!element) return;
            const height = viewport?.height ?? window.innerHeight;
            const offset = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
            element.style.setProperty("--mia-viewport-height", `${height}px`);
            element.style.setProperty("--mia-keyboard-offset", `${offset}px`);
        };
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                toggleRef.current?.focus({ preventScroll: true });
            }
        };
        updateViewport();
        viewport?.addEventListener("resize", updateViewport);
        viewport?.addEventListener("scroll", updateViewport);
        window.addEventListener("resize", updateViewport);
        element?.addEventListener("keydown", handleKey);
        return () => {
            viewport?.removeEventListener("resize", updateViewport);
            viewport?.removeEventListener("scroll", updateViewport);
            window.removeEventListener("resize", updateViewport);
            element?.removeEventListener("keydown", handleKey);
            element?.style.removeProperty("--mia-viewport-height");
            element?.style.removeProperty("--mia-keyboard-offset");
        };
    }, [isOpen]);

    useEffect(() => {
        return () => {
            requestRef.current?.abort();
            requestRef.current = null;
        };
    }, []);

    async function sendMessage(value: string) {
        const content = value.trim();
        if (!content || content.length > 500 || requestRef.current) return;

        const controller = new AbortController();
        requestRef.current = controller;
        const history = messages.filter(({ id }) => id !== "welcome").slice(-MAX_HISTORY).map(({ role, content }) => ({ role, content: content.slice(0, 2000) }));
        setMessages((current) => [...current, { id: crypto.randomUUID(), role: "user", content }]);
        setInput("");
        setIsTyping(true);

        async function showResponse(response: string) {
            if (controller.signal.aborted) return;
            if (!reduceMotion) await revealResponse(response, controller.signal, setRevealingResponse);
            if (controller.signal.aborted || requestRef.current !== controller) return;
            setRevealingResponse(null);
            setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: response }]);
        }

        try {
            const socialResponse = getSocialResponse(content, history.length > 0);
            if (socialResponse) { await showResponse(socialResponse); return; }

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: content, history }),
                signal: controller.signal,
            });

            if (!response.ok) throw new Error("Falha no atendimento.");
            const data: ChatResponse = await response.json();
            if (typeof data.response !== "string" || !data.response.trim()) throw new Error("Resposta inválida.");
            if (controller.signal.aborted) return;
            await showResponse(data.response.trim());
        } catch {
            if (controller.signal.aborted) return;
            await showResponse("Não consegui responder agora. Tente novamente ou fale com nossa equipe pelo WhatsApp (85) 3467-5705.");
        } finally {
            if (requestRef.current === controller) {
                requestRef.current = null;
                setRevealingResponse(null);
                setIsTyping(false);
            }
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void sendMessage(input);
    }

    function toggleChat() {
        if (!isOpen && messages.length === 0) {
            setMessages([createInitialMessage()]);
        }

        setIsOpen(!isOpen);
    }

    function resetChat() {
        requestRef.current?.abort();
        requestRef.current = null;
        setMessages([createInitialMessage()]);
        setRevealingResponse(null);
        setInput("");
        setIsTyping(false);
        if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
    }

    function closeChat() {
        setIsOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
    }

    return (
        <div ref={containerRef} className="mia-container fixed z-50">
            {isOpen && (
                <section aria-label="MIA — atendimento virtual da Moura Urbanismo" id="mia-panel" className="mia-panel mb-3 flex min-h-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">

                    <header className="flex shrink-0 items-center justify-between gap-1 bg-[#0F0F0F] px-3 py-2 text-white sm:px-5 sm:py-4">
                        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                <Bot size={21} strokeWidth={1.7} />
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold tracking-wide">
                                    {CHATBOT_CONFIG.name}
                                </h2>

                                <p className="mt-0.5 text-xs text-white/60">
                                    {CHATBOT_CONFIG.subtitle}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={resetChat}
                                aria-label="Reiniciar conversa"
                                title="Reiniciar conversa"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white">
                                <RotateCcw size={17} />
                            </button>

                            <button
                                type="button"
                                ref={closeRef} onClick={closeChat}
                                aria-label="Fechar atendimento"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white">
                                <X size={19} />
                            </button>
                        </div>
                    </header>

                    <div
                        ref={scrollRef}
                        role="log"
                        aria-label="Mensagens da conversa"
                        aria-live="polite"
                        className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain bg-[#F7F7F5] px-4 py-5">
                        {messages.map((message) => {
                            const isAssistant = message.role === "assistant";

                            return (
                                <div key={message.id} className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}>
                                    <div
                                        className={`min-w-0 max-w-[90%] wrap-anywhere rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${isAssistant
                                            ? "rounded-tl-sm border border-black/5 bg-white text-[#252525]"
                                            : "rounded-tr-sm bg-[#0F0F0F] text-white"
                                            }`}>
                                        {isAssistant ? <MessageText content={message.content} /> : <p className="whitespace-pre-wrap wrap-break-word">{message.content}</p>}
                                    </div>
                                </div>
                            );
                        })}

                        {revealingResponse && (
                            <div aria-hidden="true" className="flex justify-start">
                                <div className="min-w-0 max-w-[90%] wrap-anywhere rounded-2xl rounded-tl-sm border border-black/5 bg-white px-4 py-3 text-[13px] leading-relaxed text-[#252525]">
                                    <MessageText content={revealingResponse.content} visibleCharacters={revealingResponse.visibleCharacters} />
                                </div>
                            </div>
                        )}

                        {isTyping && !revealingResponse && (
                            <div className="flex items-center gap-2 text-xs text-black/45">
                                <span className="flex gap-1 rounded-xl bg-white px-4 py-3">
                                    {[0, 1, 2].map((index) => (
                                        <span
                                            key={index}
                                            className="h-1.5 w-1.5 animate-pulse rounded-full bg-black/40 motion-reduce:animate-none"
                                            style={{ animationDelay: `${index * 150}ms`, }} />
                                    ))}
                                </span>
                                MIA está digitando...
                            </div>
                        )}

                        {messages.length === 1 && (
                            <div className="pt-2">
                                <p className="mb-3 text-xs font-medium text-black/50">
                                    Como posso ajudar?
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {QUICK_QUESTIONS.map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            disabled={isTyping} onClick={() => void sendMessage(item.question)}
                                            className="min-h-11 rounded-full border border-black/10 bg-white px-3 py-2 text-xs text-black/75 transition hover:border-black/30 hover:text-black"
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="shrink-0 border-t border-black/5 bg-white p-2 sm:p-3">
                        <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-[#FAFAFA] p-1.5 focus-within:border-black/30">
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                maxLength={500}
                                placeholder="Escreva sua mensagem..."
                                aria-label="Escreva sua mensagem"
                                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-base text-black outline-none sm:text-sm placeholder:text-black/35" />

                            <button
                                type="submit"
                                disabled={!input.trim() || isTyping}
                                aria-label="Enviar mensagem"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F0F0F] text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-30">
                                <ArrowUp size={18} />
                            </button>
                        </div>

                        <div className="mt-2 flex items-center justify-center gap-1.5">
                            <Sparkles size={11} className="text-black/30" />
                            <span className="text-[10px] text-black/40">
                                Não compartilhe dados pessoais. <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-[#348B4C]">Privacidade</Link>
                            </span>
                        </div>
                    </form>
                </section>
            )}

            <div className="flex justify-end">
                <button
                    type="button"
                    ref={toggleRef} onClick={toggleChat}
                    aria-controls={isOpen ? "mia-panel" : undefined}
                    aria-label={isOpen ? "Fechar MIA" : "Conversar com a MIA"}
                    title={isOpen ? "Fechar MIA" : "Conversar com a MIA"}
                    aria-expanded={isOpen}
                    className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#0F0F0F] text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-[#252525] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                    {isOpen ? (
                        <ArrowDown size={23} strokeWidth={1.7} />
                    ) : (
                        <MessageCircle
                            size={25}
                            strokeWidth={1.7}
                            className="transition-transform group-hover:scale-110"
                        />
                    )}
                </button>
            </div>
        </div>
    );
}