import type { Metadata } from "next";
import CareersMain from "@/components/careers/CareersMain";

export const metadata: Metadata = {
    title: "Trabalhe Conosco",
    description: "Conheça as áreas profissionais da Moura Urbanismo e o formulário demonstrativo de candidatura.",
    robots: { index: false, follow: true },
};

export default function CareersPage() {
    return <CareersMain />;
}
