import HeroBlog from "./Sections/Hero/HeroBlog";
import BlogArticles from "./Sections/Articles/BlogArticles";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogMain() {
    return (
        <>
            <HeroBlog />
            <BlogArticles />
            <section aria-labelledby="blog-next-step" className="bg-white px-4 py-16 sm:px-6 lg:px-10">
                <div className="mx-auto flex w-full max-w-360 flex-col items-start justify-between gap-6 rounded-3xl bg-[#1E3A2E] p-7 text-white sm:p-12 lg:flex-row lg:items-center">
                    <div><h2 id="blog-next-step" className="text-2xl font-bold tracking-tight sm:text-3xl">Transforme conhecimento em novos planos.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/75">Conheça os empreendimentos da Moura e encontre uma localização que faça sentido para você.</p></div>
                    <Link href="/development" className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-xl bg-[#0BDA51] px-5 py-3 text-sm font-bold text-[#0F1F17] hover:bg-[#7DE49A]">Ver empreendimentos <ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
            </section>
        </>
    );
}
