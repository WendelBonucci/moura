import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, MessageCircle, Plus, ShieldCheck } from "lucide-react";

const benefits = [
    { icon: Building2, title: "Planejamento urbano", description: "Empreendimentos pensados para diferentes estilos de vida e projetos de futuro." },
    { icon: MapPin, title: "Diversidade de localizações", description: "Opções no litoral, na região metropolitana e no interior do Ceará." },
    { icon: ShieldCheck, title: "Experiência de mercado", description: "Mais de duas décadas de atuação no mercado imobiliário." },
];

const questions = [
    { question: "Como escolher o empreendimento ideal?", answer: "Considere a localização, a finalidade do terreno, a metragem desejada e seu orçamento. Utilize os filtros do catálogo e converse com a equipe para avaliar as opções." },
    { question: "Quais são os valores e condições de pagamento?", answer: "Os valores, entradas, parcelas e eventuais opções de financiamento devem ser confirmados com a equipe comercial de acordo com o empreendimento e o lote escolhido." },
    { question: "Todos os lotes estão prontos para construir?", answer: "A situação varia conforme o empreendimento. Consulte a equipe para confirmar a etapa das obras, a infraestrutura e as condições para iniciar a construção." },
    { question: "Quais documentos são necessários para comprar um lote?", answer: "A documentação depende do tipo de negociação e do comprador. Nossa equipe poderá orientar sobre os documentos necessários e o processo de contratação." },
    { question: "Como consultar a disponibilidade de lotes ou agendar uma visita?", answer: "Entre em contato pelo WhatsApp oficial da Moura Urbanismo e informe o empreendimento de interesse. A equipe poderá confirmar a disponibilidade e orientar sobre visitas." },
];

const whatsapp = "https://wa.me/558534675705";

export default function DevelopmentGuide() {
    return (
        <>
            <section aria-labelledby="development-benefits" className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="mx-auto w-full max-w-360">
                    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                        <div>
                            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Por que escolher a Moura?</span>
                            <h2 id="development-benefits" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Mais do que terrenos, <span className="text-[#348B4C]">novas possibilidades.</span></h2>
                        </div>
                        <p className="max-w-xl text-base leading-8 text-[#647168]">Cada projeto representa uma oportunidade de planejar o futuro. Conheça os diferenciais da nossa atuação e encontre um empreendimento adequado ao seu momento de vida.</p>
                    </div>
                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {benefits.map(({ icon: Icon, title, description }) => (
                            <article key={title} className="rounded-3xl border border-[#DFE8E0] bg-[#F6F9F6] p-7 transition-colors hover:border-[#B8D7BE]">
                                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#EAF6ED] text-[#348B4C]"><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></div>
                                <h3 className="text-xl font-bold text-[#0F1F17]">{title}</h3>
                                <p className="mt-3 text-sm leading-7 text-[#647168]">{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="perguntas-frequentes" aria-labelledby="development-faq" className="scroll-mt-24 border-y border-[#DFE8E0] bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="mx-auto grid w-full max-w-360 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Tire suas dúvidas</span>
                        <h2 id="development-faq" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Perguntas frequentes.</h2>
                        <p className="mt-5 max-w-sm text-base leading-8 text-[#647168]">Informações para ajudar você a dar o próximo passo com mais clareza.</p>
                        <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#348B4C] hover:text-[#1E3A2E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#348B4C]">Falar com nossa equipe <ArrowRight size={17} aria-hidden="true" /></Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        {questions.map(({ question, answer }) => (
                            <details key={question} className="group rounded-2xl border border-[#DFE8E0] bg-white open:border-[#B8D7BE]">
                                <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-sm font-semibold text-[#0F1F17] focus-visible:outline-2 focus-visible:outline-[#348B4C] sm:px-6 sm:text-base [&::-webkit-details-marker]:hidden">{question}<Plus size={20} aria-hidden="true" className="shrink-0 text-[#348B4C] transition-transform group-open:rotate-45 motion-reduce:transition-none" /></summary>
                                <p className="border-t border-[#E8EEE9] px-5 py-4 text-sm leading-7 text-[#647168] sm:px-6">{answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section aria-labelledby="development-contact" className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
                <div className="relative isolate mx-auto grid w-full max-w-360 gap-8 overflow-hidden rounded-3xl bg-[#1E3A2E] p-7 text-white sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-16">
                    <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 -z-10 h-80 w-80 rounded-full bg-[#0BDA51]/10 blur-3xl" />
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#7DE49A] uppercase"><MessageCircle size={16} aria-hidden="true" /> Atendimento comercial</span>
                        <h2 id="development-contact" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Seu próximo projeto começa com uma conversa.</h2>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">Fale com nossa equipe para conhecer as características dos empreendimentos e consultar as oportunidades disponíveis.</p>
                    </div>
                    <div className="flex flex-col items-start gap-4 lg:items-end">
                        <Link href={`${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de conhecer os empreendimentos da Moura Urbanismo.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#0BDA51] px-6 py-4 text-sm font-bold text-[#0F1F17] transition-colors hover:bg-[#7DE49A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"><MessageCircle size={20} aria-hidden="true" /> Conversar pelo WhatsApp <ArrowRight size={18} aria-hidden="true" /></Link>
                        <span className="inline-flex items-center gap-2 text-xs text-white/75"><CheckCircle2 size={16} aria-hidden="true" className="text-[#7DE49A]" /> Canal oficial de atendimento</span>
                    </div>
                </div>
            </section>
        </>
    );
}
