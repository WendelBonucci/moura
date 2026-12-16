import type { Metadata } from "next";
import HomeMain from "@/components/home/HomeMain";

export const metadata: Metadata = {
    title: { absolute: "Lotes e loteamentos no Ceará | Moura Urbanismo" },
    description: "Compare loteamentos e condomínios da Moura Urbanismo no Ceará. Consulte cidades, metragens e opções de financiamento com nossa equipe.",
    alternates: { canonical: "/" },
};

export default function Home() {
    return <HomeMain />;
}
