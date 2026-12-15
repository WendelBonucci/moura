import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { getReadingTime, type BlogPost } from "@/lib/blog-posts";
import BlogCover from "./BlogCover";

export default function BlogCard({ post }: { post: BlogPost }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DFE8E0] bg-white shadow-sm transition-colors hover:border-[#B8D7BE]">
            <Link href={`/blog/${post.slug}`} aria-label={`Ler: ${post.title}`} className="relative block h-56 overflow-hidden">
                <BlogCover post={post} />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#1E3A2E]">{post.category}</span>
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="flex items-center gap-2 text-xs font-medium text-[#647168]"><Clock3 size={15} aria-hidden="true" /> {getReadingTime(post)} min de leitura</span>
                <h3 className="mt-4 text-xl font-bold leading-snug text-[#0F1F17]"><Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[#348B4C]">{post.title}</Link></h3>
                <p className="mt-3 text-sm leading-7 text-[#647168]">{post.description}</p>
                <Link href={`/blog/${post.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-[#348B4C] hover:text-[#1E3A2E]">Ler artigo <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
            </div>
        </article>
    );
}
