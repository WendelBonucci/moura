import type { Metadata } from "next";
import BlogMain from "@/components/blog/BlogMain";

export const metadata: Metadata = {
    title: "Blog",
    description: "Artigos sobre construção, terrenos, investimentos, documentação e qualidade de vida no Ceará.",
};

export default function BlogPage() {
    return <BlogMain />;
}
