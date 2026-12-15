import type { Metadata } from "next";
import AdminDemo from "@/components/admin/AdminDemo";

export const metadata: Metadata = {
    title: "Painel Administrativo — Demonstração",
    description: "Protótipo administrativo da Moura Urbanismo com dados fictícios.",
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function AdminPage() {
    return <AdminDemo />;
}
