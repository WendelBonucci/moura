"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2, MapPin, Map, Award } from "lucide-react";
import { developments, developmentRegions, developmentMunicipalityCount } from "@/lib/developments";

const regionalPresence = developmentRegions.map((region) => {
    const projects = developments.filter((item) => item.region === region);
    return { region, count: projects.length, municipalities: [...new Set(projects.map((item) => item.municipality))].sort((a, b) => a.localeCompare(b, "pt-BR")) };
}).filter((item) => item.count > 0);

const indicators = [
    { icon: Award, value: "+20", label: "Anos de experiência" },
    { icon: Building2, value: developments.length, label: "Empreendimentos no catálogo" },
    { icon: MapPin, value: developmentMunicipalityCount, label: "Municípios no catálogo" },
    { icon: Map, value: regionalPresence.length, label: "Regiões comerciais" },
];

export default function AboutPresence() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="presenca-no-ceara" aria-labelledby="about-presence-title" className="scroll-mt-24 border-y border-[#DFE8E0] bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 xl:px-12">
            <div className="mx-auto w-full max-w-360">
                <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr] lg:items-end">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Moura em números</span>
                        <h2 id="about-presence-title" className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl lg:text-5xl">Nossa presença <span className="block text-[#348B4C]">pelo Ceará.</span></h2>
                    </div>
                    <p className="max-w-xl text-base leading-8 text-[#647168]">Do litoral ao interior, conheça a distribuição dos empreendimentos apresentados em nosso catálogo e as diferentes regiões que fazem parte dessa atuação.</p>
                </div>
                <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {indicators.map(({ icon: Icon, value, label }, index) => (
                        <motion.article key={label} initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.06 }} className="rounded-2xl border border-[#DFE8E0] bg-white p-5 sm:p-7">
                            <Icon size={23} strokeWidth={1.7} aria-hidden="true" className="text-[#348B4C]" />
                            <p className="mt-5 text-3xl font-bold tracking-tight text-[#1E3A2E] sm:text-4xl">{value}</p>
                            <p className="mt-2 text-xs font-medium leading-6 text-[#647168] sm:text-sm">{label}</p>
                        </motion.article>
                    ))}
                </div>
                <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {regionalPresence.map(({ region, count, municipalities }) => (
                        <article key={region} className="flex flex-col rounded-2xl border border-[#DFE8E0] bg-white p-6 sm:p-7">
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3"><MapPin size={21} className="shrink-0 text-[#348B4C]" aria-hidden="true" /><h3 className="font-bold text-[#1E3A2E]">{region}</h3></div>
                                <span className="shrink-0 rounded-full bg-[#EAF6ED] px-3 py-1 text-xs font-semibold text-[#348B4C]">{count} {count === 1 ? "projeto" : "projetos"}</span>
                            </div>
                            <ul className="mt-5 flex flex-wrap gap-2">{municipalities.map((municipality) => <li key={municipality} className="rounded-lg bg-[#F2F7F3] px-3 py-1.5 text-xs font-medium text-[#53675A]">{municipality}</li>)}</ul>
                            <div aria-hidden="true" className="mt-auto pt-6"><div className="h-1.5 overflow-hidden rounded-full bg-[#EAF6ED]"><div style={{ width: `${count / developments.length * 100}%` }} className="h-full rounded-full bg-[#348B4C]" /></div></div>
                        </article>
                    ))}
                    <div className="flex flex-col justify-center rounded-2xl bg-[#1E3A2E] p-6 text-white sm:p-7">
                        <h3 className="text-xl font-bold tracking-tight">Conheça nossas localizações.</h3>
                        <p className="mt-3 text-sm leading-7 text-white/75">Explore o catálogo por município e região para encontrar o empreendimento que combina com seus planos.</p>
                        <Link href="/development#empreendimentos" className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#7DE49A] hover:text-white">Explorar empreendimentos <ArrowRight size={17} aria-hidden="true" /></Link>
                    </div>
                </div>
                <p className="mt-6 text-xs leading-6 text-[#647168]">Os números representam o catálogo atual do site e sua classificação comercial por região, não o total histórico de empreendimentos entregues ou a disponibilidade de lotes.</p>
            </div>
        </section>
    );
}
