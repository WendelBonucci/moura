import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText, LockKeyhole, ShieldCheck, Phone } from "lucide-react";
import { privacySections } from "@/lib/privacy";
import { contactInfo } from "@/lib/contact-info";

export const metadata: Metadata = {
    title: "Política de Privacidade",
    description: "Conheça as práticas de privacidade, os serviços utilizados e os direitos relacionados à proteção de dados no site Moura Urbanismo.",
};

export default function PrivacyPage() {
    return (
        <>
            <section aria-labelledby="privacy-title" className="relative isolate overflow-hidden bg-[#0F1F17] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-10">
                <div aria-hidden="true" className="pointer-events-none absolute -top-32 -right-20 h-96 w-96 rounded-full bg-[#0BDA51]/10 blur-3xl" />
                <div className="relative mx-auto grid w-full max-w-360 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#7DE49A] uppercase"><ShieldCheck size={17} aria-hidden="true" /> Privacidade e transparência</span>
                        <h1 id="privacy-title" className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Política de <span className="text-[#7DE49A]">Privacidade.</span></h1>
                        <p className="mt-5 max-w-xl text-base leading-8 text-white/75">Entenda como as informações são tratadas neste site, quais serviços utilizamos e como exercer seus direitos.</p>
                        <Link href="#conteudo-privacidade" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#0BDA51] px-6 py-3 text-sm font-bold text-[#0F1F17] transition-colors hover:bg-[#7DE49A]">Consultar política <ArrowDown size={19} aria-hidden="true" /></Link>
                    </div>
                    <div className="max-w-sm rounded-3xl border border-white/15 bg-white/5 p-7 lg:justify-self-end">
                        <LockKeyhole size={32} className="text-[#7DE49A]" aria-hidden="true" />
                        <p className="mt-5 text-xl font-bold">Respeito às suas informações.</p>
                        <p className="mt-3 text-sm leading-7 text-white/70">Versão demonstrativa — documento preliminar sujeito à revisão da empresa antes do lançamento oficial.</p>
                    </div>
                </div>
            </section>

            <section id="conteudo-privacidade" aria-label="Conteúdo da política de privacidade" className="scroll-mt-24 bg-[#F6F9F6] px-4 py-12 sm:px-6 sm:py-20 lg:px-10">
                <div className="mx-auto grid w-full max-w-360 gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
                    <nav aria-label="Seções da política" className="rounded-3xl border border-[#DFE8E0] bg-white p-6 lg:sticky lg:top-28">
                        <span className="flex items-center gap-2 text-sm font-bold text-[#1E3A2E]"><FileText size={19} aria-hidden="true" /> Nesta página</span>
                        <ul className="mt-4 space-y-1">
                            {privacySections.map(({ id, title }, index) => <li key={id}><Link href={`#${id}`} className="flex gap-3 rounded-lg px-3 py-2.5 text-sm leading-6 text-[#53675A] transition-colors hover:bg-[#EAF6ED] hover:text-[#1E3A2E]"><span className="font-semibold text-[#348B4C]">{String(index + 1).padStart(2, "0")}</span>{title}</Link></li>)}
                        </ul>
                    </nav>
                    <div className="rounded-3xl border border-[#DFE8E0] bg-white p-6 shadow-sm select-text sm:p-10 lg:p-12">
                        <p className="rounded-xl border border-[#D8E8DB] bg-[#F6F9F6] p-4 text-sm leading-7 text-[#53675A]"><strong className="text-[#1E3A2E]">Aviso:</strong> esta versão descreve os recursos atuais do projeto. Não constitui aprovação jurídica da política definitiva da empresa.</p>
                        {privacySections.map((section, index) => (
                            <section key={section.id} id={section.id} aria-labelledby={`privacy-${section.id}`} className="scroll-mt-28 border-b border-[#E8EEE9] py-8 last:border-0">
                                <h2 id={`privacy-${section.id}`} className="text-xl font-bold tracking-tight text-[#0F1F17] sm:text-2xl"><span className="mr-2 text-[#348B4C]">{index + 1}.</span>{section.title}</h2>
                                <div className="mt-4 space-y-3 text-sm leading-8 text-[#53675A] sm:text-base">
                                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                                    {"bullets" in section && section.bullets && <ul className="list-disc space-y-2 pl-5">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                                </div>
                            </section>
                        ))}
                        <div className="mt-6 rounded-2xl border border-[#D8E8DB] bg-[#F6F9F6] p-6">
                            <p className="font-bold text-[#1E3A2E]">Canais de atendimento</p>
                            <p className="mt-2 text-sm leading-7 text-[#53675A]">{contactInfo.address}</p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <Link href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A2E] px-4 py-3 text-sm font-semibold text-white"><Phone size={17} aria-hidden="true" /> {contactInfo.phone}</Link>
                                <Link href="/contato" className="inline-flex items-center gap-2 rounded-xl border border-[#D8E8DB] bg-white px-4 py-3 text-sm font-semibold text-[#1E3A2E]">Página de contato <ArrowUpRight size={17} aria-hidden="true" /></Link>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#348B4C]">
                            <Link href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares" target="_blank" rel="noopener noreferrer" className="underline underline-offset-3">Direitos dos titulares — ANPD</Link>
                            <Link href="https://console.groq.com/docs/your-data" target="_blank" rel="noopener noreferrer" className="underline underline-offset-3">Tratamento de dados na Groq</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
