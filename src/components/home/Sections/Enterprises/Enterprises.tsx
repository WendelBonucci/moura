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
                <details className="mt-7 border-y border-[#DFE8E0]">
                    <summary className="cursor-pointer py-5 font-semibold text-[#1E3A2E]">Conheça os {cities.length} municípios do catálogo</summary>
                    <ul className="grid grid-cols-2 gap-3 pb-6 text-sm text-[#405747] sm:grid-cols-3 lg:grid-cols-5">
                        {cities.map((city) => <li key={city}>{city}</li>)}
                    </ul>
                </details>
            </div>
        </section>
    );
}
