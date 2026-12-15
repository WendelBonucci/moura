"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { blogCategories, blogPosts, filterBlogPosts, getReadingTime, type BlogCategory } from "@/lib/blog-posts";
import BlogCard from "../../BlogCard";
import BlogCover from "../../BlogCover";

export default function BlogArticles() {
    const [category, setCategory] = useState<BlogCategory | "Todos">("Todos");
    const [query, setQuery] = useState("");
    const reduceMotion = useReducedMotion();
    const filtered = filterBlogPosts(category, query);
    const featured = blogPosts[0];
    const showFeatured = category === "Todos" && !query.trim();
    const posts = showFeatured ? filtered.filter((post) => post.slug !== featured.slug) : filtered;
    const clearFilters = () => { setCategory("Todos"); setQuery(""); };

    return (
        <section id="artigos" aria-labelledby="blog-articles-title" className="scroll-mt-24 bg-[#F6F9F6] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
            <div className="mx-auto w-full max-w-360">
                <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#348B4C] uppercase"><span className="h-2 w-2 rounded-full bg-[#0BDA51]" /> Nosso conteúdo</span>
                        <h2 id="blog-articles-title" className="mt-4 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">Explore, aprenda e <span className="text-[#348B4C]">planeje.</span></h2>
                        <p className="mt-4 text-sm leading-7 text-[#647168]">Encontre artigos sobre os assuntos que fazem parte da sua jornada.</p>
                    </div>
                    <div className="w-full lg:max-w-sm">
                        <label htmlFor="blog-search" className="mb-2 block text-xs font-semibold text-[#53675A]">Buscar artigos</label>
                        <div className="relative"><Search size={19} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#348B4C]" /><input id="blog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: construção, terreno, documentos" className="min-h-12 w-full rounded-xl border border-[#D8E8DB] bg-white py-3 pr-4 pl-12 text-sm text-[#0F1F17] outline-none focus:border-[#348B4C] focus:ring-2 focus:ring-[#348B4C]/20" /></div>
                    </div>
                </div>
                <div role="group" aria-label="Categorias do blog" className="flex flex-wrap gap-2 rounded-2xl border border-[#DFE8E0] bg-white p-4">
                    {(["Todos", ...blogCategories] as const).map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#348B4C] ${category === item ? "border-[#1E3A2E] bg-[#1E3A2E] text-white" : "border-[#D8E8DB] text-[#53675A] hover:border-[#348B4C] hover:text-[#348B4C]"}`}>{item}</button>)}
                </div>
                <div className="my-6 flex flex-wrap items-center justify-between gap-3">
                    <p role="status" className="text-sm font-medium text-[#53675A]">{filtered.length} {filtered.length === 1 ? "artigo encontrado" : "artigos encontrados"}</p>
                    {(category !== "Todos" || query !== "") && <button type="button" onClick={clearFilters} className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#348B4C] hover:bg-[#EAF6ED]"><X size={16} aria-hidden="true" /> Limpar filtros</button>}
                </div>
                {showFeatured && (
                    <article className="group mb-9 grid overflow-hidden rounded-3xl border border-[#DFE8E0] bg-white shadow-sm lg:grid-cols-2">
                        <Link href={`/blog/${featured.slug}`} aria-label={`Ler: ${featured.title}`} className="relative block min-h-64 overflow-hidden lg:min-h-90"><BlogCover post={featured} sizes="(max-width: 1024px) 100vw, 50vw" /></Link>
                        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                            <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-[#EAF6ED] px-3 py-1.5 text-xs font-bold text-[#348B4C]">Em destaque</span><span className="flex items-center gap-1.5 text-xs text-[#647168]"><Clock3 size={15} aria-hidden="true" /> {getReadingTime(featured)} min de leitura</span></div>
                            <h3 className="mt-5 text-3xl font-bold tracking-tight text-[#0F1F17] sm:text-4xl">{featured.title}</h3>
                            <p className="mt-5 text-base leading-8 text-[#647168]">{featured.description}</p>
                            <Link href={`/blog/${featured.slug}`} className="mt-7 inline-flex min-h-12 w-fit items-center gap-3 rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-bold text-white hover:bg-[#2E7D45]">Ler artigo completo <ArrowRight size={18} aria-hidden="true" /></Link>
                        </div>
                    </article>
                )}
                {filtered.length === 0 ? <div className="rounded-3xl border border-dashed border-[#B8D7BE] bg-white px-5 py-14 text-center"><Search size={32} aria-hidden="true" className="mx-auto text-[#348B4C]" /><h3 className="mt-4 text-xl font-bold text-[#0F1F17]">Nenhum artigo encontrado</h3><p className="mt-3 text-sm text-[#647168]">Experimente outro termo ou categoria.</p><button type="button" onClick={clearFilters} className="mt-5 cursor-pointer rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-bold text-white">Ver todos os artigos</button></div> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {posts.map((post, index) => <motion.div key={post.slug} initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : (index % 3) * 0.05 }}><BlogCard post={post} /></motion.div>)}
                </div>}
            </div>
        </section>
    );
}
