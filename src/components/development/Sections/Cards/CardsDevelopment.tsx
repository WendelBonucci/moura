"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2, CheckCircle2, ChevronLeft, ChevronRight, MapPin, Search, X, } from "lucide-react";

import { developments, developmentRegions, filterDevelopments, formatDevelopmentPrice, developmentCommercialNotice, type Development, type DevelopmentRegion } from "@/lib/developments";

function DevelopmentGallery({ photos, name }: { photos: NonNullable<Development["gallery"]>; name: string }) {
    const [active, setActive] = useState(0);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const step = (direction: number) => setActive((index) => (index + direction + photos.length) % photos.length);
    const photo = photos[active];
    if (!photo) return null;

    return (
        <figure className="mt-5">
            <div className="relative aspect-4/3 touch-pan-y overflow-hidden rounded-2xl bg-[#EAF6ED]" onTouchStart={(event) => { const touch = event.touches[0]; touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null; }} onTouchCancel={() => { touchStart.current = null; }} onTouchEnd={(event) => { const start = touchStart.current; touchStart.current = null; const touch = event.changedTouches[0]; if (!start || !touch) return; const dx = touch.clientX - start.x; const dy = touch.clientY - start.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1); }}>
                <Image src={photo.src} alt={`${photo.label} do ${name}`} fill sizes="(max-width: 600px) 90vw, 508px" className="object-contain" />
                {photos.length > 1 && <><button type="button" aria-label="Imagem anterior" onClick={() => step(-1)} className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F1F17]/80 text-white"><ChevronLeft size={22} aria-hidden="true" /></button><button type="button" aria-label="Próxima imagem" onClick={() => step(1)} className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0F1F17]/80 text-white"><ChevronRight size={22} aria-hidden="true" /></button></>}
            </div>
            <figcaption aria-live="polite" className="my-3 text-sm text-[#405747]">{photo.label} · Imagem ilustrativa · {active + 1}/{photos.length}</figcaption>
            <div className="grid grid-cols-2 gap-2 min-[380px]:grid-cols-4">
                {photos.map(({ src, label }, index) => (
                    <button key={src} type="button" aria-label={`Mostrar imagem de ${label}`} aria-pressed={index === active} onClick={() => setActive(index)} className="relative aspect-4/3 min-h-11 cursor-pointer overflow-hidden rounded-lg aria-pressed:ring-2 aria-pressed:ring-[#286638] aria-pressed:ring-offset-2">
                        <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                    </button>
                ))}
            </div>
        </figure>
    );
}

export default function CardsDevelopment() {
    const [selectedDevelopment, setSelectedDevelopment] =
        useState<Development | null>(null);

    const [region, setRegion] = useState<DevelopmentRegion | "Todos">("Todos");
    const [search, setSearch] = useState("");
    const filteredDevelopments = filterDevelopments(region, search);
    const filters = ["Todos", ...developmentRegions] as const;
    const clearFilters = () => { setRegion("Todos"); setSearch(""); };

    const reduceMotion = useReducedMotion();
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    const closeModal = () => setSelectedDevelopment(null);

    const openModal = (development: Development) => {
        previousFocusRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;

        setSelectedDevelopment(development);
    };

    useEffect(() => {
        if (!selectedDevelopment) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const frame = requestAnimationFrame(() => {
            closeButtonRef.current?.focus();
        });

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedDevelopment(null);
                return;
            }

            if (event.key === "Tab" && dialogRef.current) {
                const elements = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'));
                const first = elements[0], last = elements[elements.length - 1];
                if (first && last && event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                else if (first && last && !event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            cancelAnimationFrame(frame);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
            previousFocusRef.current?.focus();
        };
    }, [selectedDevelopment]);

    return (
        <section
            id="empreendimentos"
            aria-labelledby="developments-title"
            className="scroll-mt-24 bg-[#F6F9F6] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
            <div className="mx-auto w-full max-w-360">

                <motion.div
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 25, }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: reduceMotion ? 0 : 0.65 }}
                    className="mb-12 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase sm:text-sm">
                            <span className="h-2 w-2 rounded-full bg-[#0BDA51]" />
                            Nossas oportunidades
                        </span>

                        <h2 id="developments-title" className="text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl lg:text-5xl">
                            Encontre o lugar ideal para
                            <span className="block text-[#348B4C]">
                                construir sua história.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-8 text-[#647168]">
                            Conheça nossos empreendimentos e descubra oportunidades
                            planejadas para diferentes estilos de vida, com o
                            compromisso e a experiência da Moura Urbanismo.
                        </p>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D8E8DB] bg-white px-4 py-2.5 text-xs font-semibold text-[#348B4C]">
                        <Building2 size={16} aria-hidden="true" />
                        {developments.length} empreendimentos no catálogo
                    </div>
                </motion.div>

                <div className="mb-8 rounded-3xl border border-[#DFE8E0] bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-[#0F1F17]">Explore por região</h3>
                            <p className="mt-1 text-sm leading-6 text-[#647168]">Escolha onde deseja construir ou investir.</p>
                        </div>
                        <div className="w-full lg:max-w-sm">
                            <label htmlFor="development-search" className="mb-2 block text-xs font-semibold text-[#53675A]">Buscar empreendimento ou cidade</label>
                            <div className="relative">
                                <Search size={19} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#348B4C]" />
                                <input id="development-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Ex.: Cascavel, Buriti, Aracati" className="min-h-12 w-full rounded-xl border border-[#D8E8DB] bg-[#F6F9F6] py-3 pr-4 pl-12 text-sm text-[#0F1F17] outline-none placeholder:text-[#647168] focus:border-[#348B4C] focus:ring-2 focus:ring-[#348B4C]/20" />
                            </div>
                        </div>
                    </div>
                    <div role="group" aria-label="Filtrar por região" className="mt-6 flex flex-wrap gap-2">
                        {filters.map((item) => {
                            const count = item === "Todos" ? developments.length : developments.filter((development) => development.region === item).length;
                            const active = region === item;
                            return (
                                <button key={item} type="button" aria-pressed={active} onClick={() => setRegion(item)} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348B4C] sm:text-sm ${active ? "border-[#1E3A2E] bg-[#1E3A2E] text-white" : "border-[#D8E8DB] bg-white text-[#53675A] hover:border-[#348B4C] hover:text-[#348B4C]"}`}>
                                    {item}<span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-white/15" : "bg-[#EAF6ED] text-[#348B4C]"}`}>{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <p role="status" className="text-sm font-medium text-[#53675A]">{filteredDevelopments.length} de {developments.length} empreendimentos encontrados</p>
                    {(region !== "Todos" || search !== "") && <button type="button" onClick={clearFilters} className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#348B4C] hover:bg-[#EAF6ED] focus-visible:outline-2 focus-visible:outline-[#348B4C]"><X size={16} aria-hidden="true" /> Limpar filtros</button>}
                </div>

                {filteredDevelopments.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-[#B8D7BE] bg-white px-6 py-16 text-center">
                        <Search size={34} aria-hidden="true" className="mx-auto mb-4 text-[#348B4C]" />
                        <h3 className="text-xl font-bold text-[#0F1F17]">Nenhum empreendimento encontrado</h3>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#647168]">Tente outro nome, cidade ou região para encontrar novas oportunidades.</p>
                        <button type="button" onClick={clearFilters} className="mt-5 cursor-pointer rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2E7D45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348B4C]">Ver todos os empreendimentos</button>
                    </div>
                ) : (
                <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredDevelopments.map((development, index) => (
                        <motion.article
                            key={development.id}
                            id={`projeto-${development.id}`}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 30, }}
                            whileInView={{ opacity: 1, y: 0, }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : (index % 3) * 0.1, ease: "easeOut", }}
                            whileHover={reduceMotion ? undefined : { y: -6 }}
                            className="group target:ring-2 target:ring-[#286638] flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[#DFE8E0] bg-white shadow-[0_8px_35px_rgba(15,31,23,0.035)] transition-colors duration-300 hover:border-[#B8D7BE]">

                            <div className="relative h-60 overflow-hidden sm:h-65">
                                <Image
                                    src={development.image}
                                    alt={development.imagePlaceholder ? "Imagem ilustrativa de empreendimento" : `Imagem do empreendimento ${development.name}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />

                                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0F1F17]/55 via-transparent to-transparent" />

                                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/95 px-4 py-2 text-xs font-semibold text-[#1E3A2E] shadow-sm backdrop-blur-md">
                                    {development.category}
                                </span>

                                {(development.imagePlaceholder || development.badge) && (
                                    <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1F17]/70 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#0BDA51]" />
                                        {development.imagePlaceholder ? "Imagem ilustrativa" : development.badge}
                                    </span>
                                )}
                            </div>

                            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-7">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="min-w-0 wrap-break-word text-xl font-bold tracking-tight text-[#0F1F17] sm:text-2xl">
                                        {development.name}
                                    </h3>

                                    <ArrowRight size={21} aria-hidden="true" className="mt-1 shrink-0 -rotate-45 text-[#348B4C] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </div>

                                <p className="mt-4 text-sm md:min-h-21 leading-7 text-[#647168]">
                                    {development.description}
                                </p>

                                <div className="mt-6 flex flex-col gap-3 border-t border-[#E8EEE9] pt-5">
                                    {development.location && (
                                        <div className="flex items-center gap-2.5 text-sm text-[#53675A]">
                                            <MapPin size={17} className="shrink-0 text-[#348B4C]" aria-hidden="true" />
                                            {development.location}
                                        </div>
                                    )}

                                    <div className="flex items-center gap-2.5 text-sm text-[#53675A]">
                                        <CheckCircle2
                                            size={17}
                                            className="shrink-0 text-[#348B4C]"
                                            aria-hidden="true"
                                        />
                                        {development.region}
                                    </div>
                                </div>

                                <div className="mt-5 rounded-xl bg-[#F6F9F6] p-4">
                                    <p className="text-xs font-medium text-[#647168]">{development.monthlyCents !== null ? "Parcelas anunciadas a partir de" : "Parcela inicial"}</p>
                                    <p className="mt-1 text-xl font-bold text-[#1E3A2E]">{development.monthlyCents !== null ? formatDevelopmentPrice(development.monthlyCents) + "/mês" : "Sob consulta"}</p>
                                    <p className="mt-1 text-xs text-[#647168]">Até {development.maxInstallments}x{development.minArea !== null ? " · A partir de " + development.minArea + " m²" : ""}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => openModal(development)}
                                    className="group/button mt-7 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#1E3A2E] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2E7D45] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#348B4C]"  >
                                    Saiba mais
                                    <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/button:translate-x-1" />
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
                )}

                <motion.div
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 20, }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduceMotion ? 0 : 0.6 }}
                    className="mt-12 flex flex-col items-center gap-3 text-center">
                    <p className="text-sm leading-7 text-[#647168]">
                        {developmentCommercialNotice}
                    </p>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedDevelopment && (
                    <div className="fixed inset-0 z-100 flex items-center justify-center px-3 py-3 sm:px-4 sm:py-6">
                        <motion.button
                            type="button"
                            aria-label="Fechar aviso"
                            tabIndex={-1}
                            onClick={closeModal}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.2 }}
                            className="absolute inset-0 h-full w-full cursor-default bg-[#0F1F17]/70 backdrop-blur-sm" />

                        <motion.div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="development-modal-title"
                            aria-describedby="development-modal-description"
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 20, scale: reduceMotion ? 1 : 0.96, }}
                            animate={{ opacity: 1, y: 0, scale: 1, }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.97, }}
                            transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut", }}
                            className="relative z-10 w-full max-w-145 max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain rounded-2xl bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-48px)] sm:rounded-3xl sm:p-9">

                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={closeModal}
                                aria-label="Fechar janela"
                                className="sticky top-0 z-20 ml-auto mb-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F1F5F1] text-[#53675A] transition-colors hover:bg-[#E4EEE6]">
                                <X size={19} aria-hidden="true" />
                            </button>

                            <span className="inline-flex rounded-full bg-[#EAF6ED] px-3 py-2 text-xs font-semibold text-[#348B4C]">{selectedDevelopment.category}</span>
                            <h2 id="development-modal-title" className="mt-5 pr-6 text-2xl font-bold tracking-tight text-[#0F1F17] sm:text-3xl">{selectedDevelopment.name}</h2>
                            <p className="mt-2 flex items-center gap-2 text-sm text-[#53675A]"><MapPin size={17} aria-hidden="true" /> {selectedDevelopment.location}</p>
                            <p id="development-modal-description" className="mt-4 text-sm leading-7 text-[#647168]">{selectedDevelopment.description}</p>
                            {selectedDevelopment.gallery && <DevelopmentGallery key={selectedDevelopment.id} photos={selectedDevelopment.gallery} name={selectedDevelopment.name} />}
                            <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-[#F6F9F6] p-4 min-[380px]:grid-cols-2 text-sm text-[#53675A]">
                                <div><p>Parcela anunciada</p><p className="mt-1 font-bold text-[#1E3A2E]">{selectedDevelopment.monthlyCents !== null ? "A partir de " + formatDevelopmentPrice(selectedDevelopment.monthlyCents) + "/mês" : "Sob consulta"}</p></div>
                                <div><p>Financiamento</p><p className="mt-1 font-bold text-[#1E3A2E]">Até {selectedDevelopment.maxInstallments}x</p></div>
                                <div><p>Metragem</p><p className="mt-1 font-bold text-[#1E3A2E]">{selectedDevelopment.minArea !== null ? "A partir de " + selectedDevelopment.minArea + " m²" : "Sob consulta"}</p></div>
                                {selectedDevelopment.ownFinancing && <div><p>Modalidade anunciada</p><p className="mt-1 font-bold text-[#1E3A2E]">Financiamento próprio</p></div>}
                            </div>
                            {selectedDevelopment.landmarks.length > 0 && <div className="mt-5"><h3 className="font-semibold text-[#1E3A2E]">Localização e referências</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[#647168]">{selectedDevelopment.landmarks.map((item) => <li key={item}>{item}</li>)}</ul></div>}
                            {selectedDevelopment.infrastructure.length > 0 && <div className="mt-5"><h3 className="font-semibold text-[#1E3A2E]">Infraestrutura divulgada</h3><div className="mt-3 flex flex-wrap gap-2">{selectedDevelopment.infrastructure.map((item) => <span key={item} className="rounded-full bg-[#EAF6ED] px-3 py-1.5 text-xs font-medium text-[#348B4C]">{item}</span>)}</div></div>}
                            {selectedDevelopment.workStatus && <p className="mt-4 text-sm leading-6 text-[#53675A]"><strong>Andamento publicado:</strong> {selectedDevelopment.workStatus}</p>}
                            {selectedDevelopment.sourceNote && <p className="mt-4 rounded-xl bg-[#F6F9F6] p-3 text-xs leading-6 text-[#53675A]">{selectedDevelopment.sourceNote}</p>}
                            <p className="mt-5 text-xs leading-6 text-[#647168]">{developmentCommercialNotice}</p>
                            <Link href={selectedDevelopment.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex text-sm font-semibold text-[#348B4C] underline underline-offset-3">Consultar fonte oficial <ArrowRight size={16} className="ml-1" aria-hidden="true" /></Link>
                            <Link href={`https://wa.me/558534675705?text=${encodeURIComponent("Olá! Gostaria de saber mais sobre " + selectedDevelopment.name + ".")}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2E7D45]">Consultar condições pelo WhatsApp <ArrowRight size={18} aria-hidden="true" /></Link>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}