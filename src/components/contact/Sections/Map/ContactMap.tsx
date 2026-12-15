import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { contactInfo } from "@/lib/contact-info";

export default function ContactMap() {
    const embedUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(contactInfo.address) + "&t=m&z=17&output=embed";

    return (
        <section id="localizacao" aria-labelledby="contact-location-title" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
            <div className="mx-auto w-full max-w-360">
                <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Nossa localização</span>
                        <h2 id="contact-location-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Encontre a <span className="text-[#348B4C]">Moura Urbanismo.</span></h2>
                        <p className="mt-4 flex items-start gap-2 text-sm leading-7 text-[#647168]"><MapPin size={19} className="mt-1 shrink-0 text-[#348B4C]" aria-hidden="true" /> {contactInfo.address}</p>
                    </div>
                    <Link href={contactInfo.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-fit items-center gap-3 rounded-xl border border-[#D8E8DB] px-5 py-3 text-sm font-bold text-[#1E3A2E] transition-colors hover:bg-[#EAF6ED] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#348B4C]">Traçar rota no Google Maps <ArrowUpRight size={18} aria-hidden="true" /></Link>
                </div>
                <div className="overflow-hidden rounded-3xl border border-[#DFE8E0] bg-[#F6F9F6] shadow-sm">
                    <iframe title="Mapa da localização da Moura Urbanismo em Fortaleza" src={embedUrl} loading="lazy" referrerPolicy="no-referrer" allowFullScreen className="block h-90 w-full border-0 sm:h-110 lg:h-125" />
                    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7"><p className="text-sm font-semibold text-[#53675A]">Moura Urbanismo · Centro de Fortaleza</p><Link href={contactInfo.maps} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#348B4C] underline underline-offset-3">Abrir mapa em nova aba</Link></div>
                </div>
            </div>
        </section>
    );
}
