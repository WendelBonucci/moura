import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { customerFaq } from "@/lib/customer-faq";

function FaqText({ text }: { text: string }) {
    const parts = text.split(/(\*\*[^*]+\*\*|WhatsApp \(85\) 3467-5705|\(85\) (?:3467-5705|3108-5454))/g);

    return <>{parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part === "WhatsApp (85) 3467-5705" || part === "(85) 3467-5705" || part === "(85) 3108-5454") {
            const isWhatsApp = part.startsWith("WhatsApp");
            const href = isWhatsApp ? "https://wa.me/558534675705" : part.includes("3108") ? "tel:+558531085454" : "tel:+558534675705";
            return <Link key={index} href={href} target={isWhatsApp ? "_blank" : undefined} rel={isWhatsApp ? "noopener noreferrer" : undefined} className="font-semibold text-[#1E3A2E] underline decoration-[#B8D7BE] underline-offset-3 hover:text-[#348B4C] focus-visible:outline-2 focus-visible:outline-[#348B4C]">{part}</Link>;
        }
        return part;
    })}</>;
}

const whatsapp = "https://wa.me/558534675705";

export default function CustomerFaqSection() {
    return (
            <section id="perguntas-frequentes" aria-labelledby="customer-faq-title" className="scroll-mt-24 border-y border-[#DFE8E0] bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="mx-auto grid w-full max-w-360 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Tire suas dúvidas</span>
                        <h2 id="customer-faq-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Perguntas frequentes.</h2>
                        <p className="mt-5 max-w-sm text-base leading-8 text-[#647168]">Consulte os principais procedimentos, documentos, prazos e orientações para clientes da Moura Urbanismo.</p>
                        <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#348B4C] hover:text-[#1E3A2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348B4C]">Falar com nossa equipe <ArrowRight size={17} aria-hidden="true" /></Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        {customerFaq.map(({ question, intro, steps, details }) => (
                            <details key={question} className="group rounded-2xl border border-[#DFE8E0] bg-white open:border-[#B8D7BE]">
                                <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-sm font-semibold text-[#0F1F17] focus-visible:outline-2 focus-visible:outline-[#348B4C] sm:px-6 sm:text-base [&::-webkit-details-marker]:hidden">{question}<Plus size={20} aria-hidden="true" className="shrink-0 text-[#348B4C] transition-transform group-open:rotate-45 motion-reduce:transition-none" /></summary>
                                <div className="space-y-3 border-t border-[#E8EEE9] px-5 py-5 text-sm leading-7 text-[#647168] sm:px-6 [&_strong]:font-semibold [&_strong]:text-[#1E3A2E]">
                                    <p><FaqText text={intro} /></p>
                                    {steps && <ul className="list-disc space-y-2 pl-5">{steps.map((step) => <li key={step}><FaqText text={step} /></li>)}</ul>}
                                    {details.map((detail) => <p key={detail}><FaqText text={detail} /></p>)}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
    );
}
