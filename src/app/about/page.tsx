import type { Metadata } from "next";
import AboutMain from "@/components/about/AboutMain";

export const metadata: Metadata = {
    title: "Sobre Nós",
    description: "Conheça a trajetória da Moura Urbanismo, sua presença no Ceará, missão, visão e valores institucionais.",
    openGraph: {
        title: "Sobre Nós | Moura Urbanismo",
        description: "Mais de duas décadas de atuação no mercado imobiliário cearense. Conheça nossa história e nossos princípios.",
        type: "website",
        images: ["/images/bannerMoura.png"],
    },
};

export default function AboutPage() {
    return <AboutMain />;
}
