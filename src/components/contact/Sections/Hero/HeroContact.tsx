"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, MessageCircle, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroContact() {
    const reduceMotion = useReducedMotion();

    return (
        <section aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-[#0F1F17] text-white">
            <Image src="/images/image.png" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-35" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0F1F17] via-[#0F1F17]/85 to-[#0F1F17]/25" />
            <div className="relative mx-auto grid min-h-90 w-full max-w-360 items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
                <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-[0.16em] text-[#7DE49A] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Fale com a Moura</span>
                    <h1 id="contact-title" className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Estamos perto de você. <span className="block text-[#7DE49A]">Vamos conversar?</span></h1>
                    <p className="mt-5 max-w-xl text-base leading-8 text-white/75">Conte com nossa equipe para esclarecer dúvidas, conhecer empreendimentos e receber orientações sobre seu terreno.</p>
                    <Link href="#formulario-contato" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#0BDA51] px-6 py-3 text-sm font-bold text-[#0F1F17] transition-colors hover:bg-[#7DE49A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Canais de atendimento <ArrowDown size={19} aria-hidden="true" /></Link>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.15 }} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"><MessageCircle size={25} className="shrink-0 text-[#7DE49A]" aria-hidden="true" /><div><p className="font-semibold">Atendimento ao cliente</p><p className="mt-1 text-sm text-white/70">Informações e suporte</p></div></div>
                    <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md"><MapPin size={25} className="shrink-0 text-[#7DE49A]" aria-hidden="true" /><div><p className="font-semibold">Fortaleza, Ceará</p><p className="mt-1 text-sm text-white/70">Conheça nossa localização</p></div></div>
                </motion.div>
            </div>
        </section>
    );
}
