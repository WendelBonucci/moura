import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = ["/", "/about", "/development", "/contato", "/blog", "/trabalhe-conosco", "/politica-de-privacidade", ...blogPosts.map(({ slug }) => "/blog/" + slug)];
    return paths.map((path) => ({ url: siteUrl + path }));
}
