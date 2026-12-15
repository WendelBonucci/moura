import type { Metadata } from "next";
import ContactMain from "@/components/contact/ContactMain";

export const metadata: Metadata = {
    title: "Contato",
    description: "Entre em contato com a Moura Urbanismo, conheça nossa localização em Fortaleza e consulte as perguntas frequentes.",
};

export default function ContactPage() {
    return <ContactMain />;
}
