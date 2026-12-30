import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { developments, developmentMunicipalityCount } from "@/lib/developments";
import styles from "./HeroAbout.module.css";

export default function HeroAbout() {
    return (
        <section aria-labelledby="about-hero-title" className={styles.hero}>
            <figure className={styles.scene}>
                <Image src="/images/sobre-litoral.webp" alt="Ilustração de uma rua arborizada com casas à beira-mar" fill priority sizes="(max-width: 800px) 100vw, 66vw" />
                <figcaption>Imagem ilustrativa</figcaption>
            </figure>
            <div className={styles.inner}>
                <p className={styles.label}>Sobre nós</p>
                <h1 id="about-hero-title">Conheça a <span>Moura Urbanismo</span></h1>
                <p className={styles.copy}>Há mais de 20 anos, planejamos loteamentos e condomínios no Ceará, do litoral à serra e ao sertão.</p>
                <div className={styles.actions}>
                    <Link href="/development">Ver empreendimentos <ArrowRight size={18} aria-hidden="true" /></Link>
                    <Link href="/contato">Fale conosco <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </div>
                <dl className={styles.stats}>
                    <div><dt>Anos de atuação</dt><dd>20+</dd></div>
                    <div><dt>Empreendimentos</dt><dd>{developments.length}</dd></div>
                    <div><dt>Municípios</dt><dd>{developmentMunicipalityCount}</dd></div>
                </dl>
            </div>
        </section>
    );
}
