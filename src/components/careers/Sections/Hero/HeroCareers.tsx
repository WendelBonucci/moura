"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BriefcaseBusiness, UsersRound } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroCareers() {
    const reduceMotion = useReducedMotion();

    return (
        <section aria-labelledby="careers-title" className="relative isolate overflow-hidden bg-[#0F1F17] text-white">
            <Image src="/images/image.png" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-30" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0F1F17] via-[#0F1F17]/85 to-[#0F1F17]/25" />
            <div className="relative mx-auto grid min-h-90 w-full max-w-360 items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
                <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#7DE49A] uppercase"><BriefcaseBusiness size={16} aria-hidden="true" /> Trabalhe conosco</span>
                    <h1 id="careers-title" className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Construa sua carreira <span className="block text-[#7DE49A]">com a Moura.</span></h1>
                    <p className="mt-5 max-w-xl text-base leading-8 text-white/75">Conheça as áreas de atuação da nossa equipe e explore novas possibilidades para o seu desenvolvimento profissional.</p>
                    <Link href="#vagas" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#0BDA51] px-6 py-3 text-sm font-bold text-[#0F1F17] transition-colors hover:bg-[#7DE49A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Conhecer oportunidades <ArrowDown size={19} aria-hidden="true" /></Link>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.15 }} className="max-w-sm rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-md lg:justify-self-end">
                    <UsersRound size={35} className="text-[#7DE49A]" aria-hidden="true" />
                    <p className="mt-5 text-xl font-bold">Pessoas que constroem o futuro.</p>
                    <p className="mt-3 text-sm leading-7 text-white/70">Conheça as funções e escolha a área que mais combina com seu perfil profissional.</p>
                </motion.div>
            </div>
        </section>
    );
}
