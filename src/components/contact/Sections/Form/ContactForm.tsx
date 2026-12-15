"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { contactInfo } from "@/lib/contact-info";

const subjects = ["Informações sobre empreendimentos", "Termo de Construção", "Termo de Minuta", "Transferência de Titularidade", "2ª Via de Boleto", "IPTU", "Reajuste de Carnê", "Contrato", "Outros assuntos"];

const fieldClass = "min-h-12 w-full rounded-xl border border-[#D8E8DB] bg-[#F8FAF8] px-4 py-3 text-sm text-[#0F1F17] outline-none placeholder:text-[#829287] focus:border-[#348B4C] focus:ring-2 focus:ring-[#348B4C]/20 select-text";

function formatCpf(value: string): string {
    return value.replace(/\D/g, "").slice(0, 11).replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatPhone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    const number = digits.slice(2);
    const prefixLength = number.length > 8 ? 5 : 4;
    return "(" + digits.slice(0, 2) + ") " + number.slice(0, prefixLength) + (number.length > prefixLength ? "-" + number.slice(prefixLength) : "");
}

function isValidCpf(value: string): boolean {
    const digits = value.replace(/\D/g, "");
    if (!/^\d{11}$/.test(digits) || /^(\d)\1{10}$/.test(digits)) return false;
    for (let length = 9; length <= 10; length++) {
        const sum = digits.slice(0, length).split("").reduce((total, digit, index) => total + Number(digit) * (length + 1 - index), 0);
        const remainder = (sum * 10) % 11;
        if ((remainder === 10 ? 0 : remainder) !== Number(digits[length])) return false;
    }
    return true;
}

export default function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    const cpfRef = useRef<HTMLInputElement>(null);
    const [cpf, setCpf] = useState("");
    const [phone, setPhone] = useState("");
    const [validated, setValidated] = useState(false);

    function validateForm() {
        const form = formRef.current;
        if (!form) return;
        cpfRef.current?.setCustomValidity(cpf && !isValidCpf(cpf) ? "Informe um CPF válido." : "");
        if (!form.reportValidity()) return;
        setValidated(true);
    }

    return (
        <section id="formulario-contato" aria-labelledby="contact-form-title" className="scroll-mt-24 bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
            <div className="mx-auto grid w-full max-w-360 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-14">
                <div>
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Atendimento Moura</span>
                    <h2 id="contact-form-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Como podemos <span className="text-[#348B4C]">ajudar você?</span></h2>
                    <p className="mt-5 max-w-md text-base leading-8 text-[#647168]">Escolha o assunto do seu atendimento ou fale diretamente com nossa equipe pelos canais oficiais.</p>
                    <div className="mt-8 flex flex-col gap-3">
                        <Link href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#DFE8E0] bg-white p-5 transition-colors hover:border-[#348B4C]"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6ED] text-[#348B4C]"><MessageCircle size={22} aria-hidden="true" /></span><span><span className="block text-xs font-semibold text-[#647168]">WhatsApp</span><span className="mt-1 block font-bold text-[#1E3A2E]">{contactInfo.phone}</span></span></Link>
                        <Link href="tel:+558531085454" className="group flex items-center gap-4 rounded-2xl border border-[#DFE8E0] bg-white p-5 transition-colors hover:border-[#348B4C]"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6ED] text-[#348B4C]"><Phone size={22} aria-hidden="true" /></span><span><span className="block text-xs font-semibold text-[#647168]">Telefone</span><span className="mt-1 block font-bold text-[#1E3A2E]">{contactInfo.secondaryPhone}</span></span></Link>
                    </div>
                </div>

                <div className="rounded-3xl border border-[#DFE8E0] bg-white p-5 shadow-[0_8px_35px_rgba(15,31,23,0.035)] sm:p-9">
                    <h3 className="text-2xl font-bold tracking-tight text-[#0F1F17]">Formulário de contato</h3>
                    <p className="mt-2 text-sm leading-7 text-[#647168]">Preencha os campos abaixo. Os campos marcados com * são obrigatórios para a validação.</p>
                    <div id="contact-preview-note" className="mt-5 flex items-start gap-3 rounded-xl border border-[#D8E8DB] bg-[#F6F9F6] p-4 text-sm leading-6 text-[#53675A]"><ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /><p>Formulário em fase de implantação. Use apenas dados de teste: nenhuma informação será enviada ou armazenada. Para atendimento, utilize nosso WhatsApp. Consulte a <Link href="/politica-de-privacidade" className="font-semibold text-[#348B4C] underline underline-offset-2">Política de Privacidade</Link>.</p></div>
                    <form ref={formRef} method="post" aria-describedby="contact-preview-note" onSubmit={(event) => { event.preventDefault(); validateForm(); }} onChange={() => setValidated(false)} className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2"><label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Nome completo *</label><input id="contact-name" type="text" required minLength={3} maxLength={120} autoComplete="off" placeholder="Digite seu nome completo" className={fieldClass} /></div>
                        <div><label htmlFor="contact-cpf" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">CPF (opcional)</label><input ref={cpfRef} id="contact-cpf" type="text" inputMode="numeric" autoComplete="off" value={cpf} onChange={(event) => { setCpf(formatCpf(event.target.value)); event.target.setCustomValidity(""); }} placeholder="000.000.000-00" maxLength={14} className={fieldClass} /></div>
                        <div><label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Telefone / WhatsApp *</label><input id="contact-phone" type="tel" inputMode="tel" autoComplete="off" required minLength={14} maxLength={15} value={phone} onChange={(event) => setPhone(formatPhone(event.target.value))} placeholder="(85) 99999-9999" className={fieldClass} /></div>
                        <div className="sm:col-span-2"><label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">E-mail *</label><input id="contact-email" type="email" required maxLength={160} autoComplete="off" placeholder="seuemail@exemplo.com" className={fieldClass} /></div>
                        <div className="sm:col-span-2"><label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Assunto *</label><select id="contact-subject" defaultValue="" required className={fieldClass}><option value="" disabled>Selecione o assunto</option>{subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}</select></div>
                        <div className="sm:col-span-2"><label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-[#1E3A2E]">Mensagem *</label><textarea id="contact-message" rows={5} required minLength={10} maxLength={2000} placeholder="Descreva como podemos ajudar..." className={fieldClass + " resize-y"} /></div>
                        <div className="sm:col-span-2">
                            <button type="button" onClick={validateForm} className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#1E3A2E] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2E7D45] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#348B4C]">Validar formulário <Send size={18} aria-hidden="true" /></button>
                            {validated && <p role="status" className="mt-4 flex items-start gap-2 rounded-xl bg-[#EAF6ED] p-4 text-sm leading-6 text-[#1E3A2E]"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#348B4C]" aria-hidden="true" /> Campos validados. Nenhuma mensagem foi enviada. Para falar com a equipe, utilize o WhatsApp.</p>}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
