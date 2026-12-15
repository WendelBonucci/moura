import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { blogPosts, getBlogPost, getReadingTime } from "@/lib/blog-posts";
import BlogCard from "@/components/blog/BlogCard";
import BlogCover from "@/components/blog/BlogCover";

type ArticleProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return blogPosts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
    const post = getBlogPost((await params).slug);
    if (!post) return {};
    return { title: post.title, description: post.description, openGraph: { title: post.title, description: post.description, type: "article" } };
}

export default async function BlogArticlePage({ params }: ArticleProps) {
    const post = getBlogPost((await params).slug);
    if (!post) notFound();
    const related = [...blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category), ...blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category)].slice(0, 3);

    return (
        <>
            <section className="bg-[#0F1F17] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-10">
                <div className="mx-auto max-w-4xl">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DE49A] hover:text-white"><ArrowLeft size={18} aria-hidden="true" /> Voltar ao blog</Link>
                    <div className="mt-7 flex flex-wrap items-center gap-3 text-xs"><span className="rounded-full bg-white/10 px-3 py-2 font-semibold text-[#7DE49A]">{post.category}</span><span className="inline-flex items-center gap-1.5 text-white/75"><Clock3 size={15} aria-hidden="true" /> {getReadingTime(post)} min de leitura</span></div>
                    <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
                    <p className="mt-5 max-w-3xl text-base leading-8 text-white/75">{post.description}</p>
                </div>
            </section>
            <section className="bg-white px-4 py-10 sm:px-6 sm:py-16">
                <article className="mx-auto max-w-4xl">
                    <div className="relative h-64 overflow-hidden rounded-3xl sm:h-90"><BlogCover post={post} sizes="(max-width: 900px) 100vw, 896px" /></div>
                    <div className="mx-auto mt-10 max-w-3xl space-y-9 select-text">
                        {post.sections.map(({ heading, body }) => <section key={heading}><h2 className="text-2xl font-bold tracking-tight text-[#0F1F17]">{heading}</h2><p className="mt-4 text-base leading-8 text-[#53675A]">{body}</p></section>)}
                        {post.reference && <p className="border-t border-[#DFE8E0] pt-5 text-sm leading-7 text-[#647168]">Tema inspirado no <Link href={post.reference} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#348B4C] underline underline-offset-3">blog original da Moura Urbanismo</Link>. Texto editorial demonstrativo, elaborado para esta versão do site.</p>}
                        <div className="rounded-2xl border border-[#DFE8E0] bg-[#F6F9F6] p-6"><p className="text-lg font-bold text-[#0F1F17]">Quer conhecer nossas oportunidades?</p><p className="mt-2 text-sm leading-7 text-[#647168]">Explore os empreendimentos ou converse com a equipe da Moura.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/development" className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A2E] px-5 py-3 text-sm font-semibold text-white">Empreendimentos <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/contato" className="inline-flex items-center rounded-xl border border-[#D8E8DB] px-5 py-3 text-sm font-semibold text-[#1E3A2E]">Fale conosco</Link></div></div>
                    </div>
                </article>
            </section>
            <section aria-labelledby="related-title" className="bg-[#F6F9F6] px-4 py-16 sm:px-6 lg:px-10">
                <div className="mx-auto max-w-360"><h2 id="related-title" className="mb-8 text-3xl font-bold tracking-tight text-[#0F1F17]">Continue sua leitura.</h2><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{related.map((item) => <BlogCard key={item.slug} post={item} />)}</div></div>
            </section>
        </>
    );
}
