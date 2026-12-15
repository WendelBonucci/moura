import Image from "next/image";
import { BookOpen, Building2, FileText, House, MapPin, ShieldCheck } from "lucide-react";
import type { BlogPost } from "@/lib/blog-posts";

const icons = { "Investimentos": Building2, "Construção": House, "Mercado imobiliário": MapPin, "Documentação": FileText, "Qualidade de vida": ShieldCheck };

export default function BlogCover({ post, sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" }: { post: BlogPost; sizes?: string }) {
    const Icon = icons[post.category] ?? BookOpen;
    return (
        <div className="absolute inset-0 overflow-hidden bg-[#1E3A2E]">
            {post.image ? (
                <>
                    <Image src={post.image} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0F1F17]/60 to-transparent" />
                    <span className="absolute right-3 bottom-3 rounded-full bg-[#0F1F17]/75 px-3 py-1.5 text-[10px] font-medium text-white">Imagem ilustrativa</span>
                </>
            ) : (
                <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#1E3A2E] via-[#2E6544] to-[#0F1F17]">
                    <span className="absolute -top-16 -right-16 h-56 w-56 rounded-full border border-white/10" />
                    <span className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full border border-[#7DE49A]/15" />
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-[#7DE49A]"><Icon size={43} strokeWidth={1.35} /></div>
                </div>
            )}
        </div>
    );
}
