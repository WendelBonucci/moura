import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { developments, developmentMunicipalityCount } from "@/lib/developments";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="moura-home-hero" aria-labelledby="home-title">
            <div className="moura-home-grid">
                <div className="moura-home-intro">
                    <h1 id="home-title">Encontre o lugar ideal para <span>construir seu futuro.</span></h1>
                    <p>A Moura Urbanismo desenvolve loteamentos e condomínios no Ceará. Conheça as opções de financiamento próprio para o seu lote.</p>
                    <div className="moura-home-links">
                        <Link href="/development">Ver empreendimentos <ArrowRight size={18} aria-hidden="true" /></Link>
                        <Link href="/contato">Fale com um consultor <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    </div>
                    <dl className="moura-home-numbers">
                        <div><dt>Anos de atuação</dt><dd>20+</dd></div>
                        <div><dt>Empreendimentos</dt><dd>{developments.length}</dd></div>
                        <div><dt>Municípios</dt><dd>{developmentMunicipalityCount}</dd></div>
                    </dl>
                </div>
                <figure className="moura-home-view">
                    <Image src="/images/home-litoral.webp" alt="Vista aérea ilustrativa de lotes entre coqueiros e falésias à beira-mar" fill preload sizes="(max-width: 900px) 100vw, (max-width: 1440px) 50vw, 670px" />
                    <figcaption>Imagem ilustrativa</figcaption>
                </figure>
            </div>
        </section>
    );
}
