import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { developments } from "@/lib/developments";

const cities = [...new Set(developments.map((item) => item.municipality))].sort((a, b) => a.localeCompare(b, "pt-BR"));
const featured = developments.filter((item) => !item.imagePlaceholder).slice(0, 2);

export default function Enterprises() {
    return (
        <section aria-labelledby="enterprises-title" className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                    <h2 id="enterprises-title" className="text-3xl font-bold tracking-tight text-[#142B20] sm:text-4xl lg:text-5xl">Empreendimentos em destaque</h2>
                    <Link href="/development#empreendimentos" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#286638] hover:underline">
                        Ver todos os {developments.length} empreendimentos <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                    {featured.map((item) => (
                        <Link key={item.id} href={`/development#projeto-${item.id}`} className="group overflow-hidden rounded-3xl border border-[#D9E5DB] transition-shadow hover:shadow-lg">
                            <div className="relative aspect-[2/1] overflow-hidden bg-[#E7F3E9]">
                                <Image src={item.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 600px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                            </div>
                            <div className="p-5 sm:p-7">
                                <p className="flex items-center gap-2 text-sm text-[#405747]"><MapPin size={16} aria-hidden="true" />{item.location ?? item.municipality}</p>
                                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#142B20]">{item.name}</h3>
                                <p className="mt-2 text-sm leading-6 text-[#45584B]">{item.category}{item.minArea !== null && ` · Lotes a partir de ${item.minArea} m²`}</p>
                                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#286638] group-hover:underline">Ver no catálogo <ArrowRight size={17} aria-hidden="true" /></span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <section aria-labelledby="cities-title" className="mt-16 text-center lg:mt-20">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F713A]">Onde estamos presentes</p>
                <h2 id="cities-title" className="mt-3 px-4 text-3xl font-bold tracking-tight text-[#142B20] sm:text-4xl">
                    Construindo sonhos <span className="text-[#2F713A]">por todo o Ceará.</span>
                </h2>
                <div className="moura-cities mt-8">
                    <div className="moura-window overflow-hidden">
                        <div className="moura-track flex w-max">
                            {[0, 1].map((copy) => (
                                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                                    {cities.map((city) => (
                                        <li key={city} className="flex items-center gap-3 whitespace-nowrap px-5 py-3 text-xl font-semibold tracking-tight text-[#1E3A2E] sm:px-8 sm:text-2xl">
                                            <span className="grid size-12 place-items-center rounded-xl bg-[#E7F3E9] text-[#2F713A]">
                                                <MapPin size={23} strokeWidth={1.7} aria-hidden="true" />
                                            </span>
                                            {city} - CE
                                        </li>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    </div>
                    <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-[#405747]">
                        <input type="checkbox" className="size-4 accent-[#286638]" />
                        Pausar carrossel
                    </label>
                </div>
                <style>{`
                    @keyframes moura-cidades { to { transform: translateX(-50%); } }
                    .moura-window { mask-image: linear-gradient(to right, transparent, black 7%, black 93%, transparent); }
                    .moura-track { animation: moura-cidades 65s linear infinite; }
                    .moura-cities:has(input:checked) .moura-track { animation-play-state: paused; }
                    @media (hover: hover) { .moura-window:hover .moura-track { animation-play-state: paused; } }
                    @media (prefers-reduced-motion: reduce) {
                        .moura-window { mask-image: none; }
                        .moura-track { animation: none; width: 100%; }
                        .moura-track ul { width: 100%; flex-wrap: wrap; justify-content: center; }
                        .moura-track ul[aria-hidden="true"], .moura-cities label { display: none; }
                        .moura-track li { font-size: 1rem; padding: .5rem; }
                    }
                `}</style>
            </section>
        </section>
    );
}
