import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Users } from "lucide-react";

export default function AboutCareers() {
    return (
        <section aria-labelledby="about-careers-title" className="bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-12">
            <div className="relative isolate mx-auto grid w-full max-w-360 items-center gap-8 overflow-hidden rounded-3xl bg-[#0F1F17] p-7 text-white sm:p-12 lg:grid-cols-[1fr_auto] lg:p-16">
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-[#0BDA51]/10 blur-3xl" />
                <div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#7DE49A] uppercase"><Users size={17} aria-hidden="true" /> Pessoas e oportunidades</span>
                    <h2 id="about-careers-title" className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Construa sua trajetória com a Moura.</h2>
                    <p className="mt-4 max-w-xl text-base leading-8 text-white/75">Conheça as áreas profissionais apresentadas na página Trabalhe Conosco e descubra como a sua experiência pode se conectar ao nosso negócio.</p>
                </div>
                <Link href="/trabalhe-conosco" className="inline-flex min-h-12 w-fit items-center justify-center gap-3 rounded-xl bg-[#0BDA51] px-6 py-3 text-sm font-bold text-[#0F1F17] transition-colors hover:bg-[#7DE49A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><BriefcaseBusiness size={19} aria-hidden="true" /> Trabalhe Conosco <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
        </section>
    );
}
