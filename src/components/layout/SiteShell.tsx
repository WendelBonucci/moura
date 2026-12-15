"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import ChatBot from "@/components/layout/ChatBot/ChatBot";

export default function SiteShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

    return (
        <>
            {!isAdmin && <Header />}
            <main id="main-content" className="flex-1">{children}</main>
            {!isAdmin && <><Footer /><ChatBot /></>}
        </>
    );
}
