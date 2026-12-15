export type Development = {
    id: number;
    name: string;
    image: string;
    imagePlaceholder?: boolean;
    description: string;
    location?: string;
    category: string;
    installments?: string;
    badge?: string;
};

export const developments: Development[] = [
    {
        id: 1,
        name: "Caminhos da Praia",
        image: "/images/caminhodaPraia.png",
        description:
            "Um empreendimento planejado para quem busca tranquilidade, qualidade de vida e novas possibilidades perto do litoral.",
        location: "Majorlândia - CE",
        category: "Loteamento aberto",
        badge: "Conheça o empreendimento",
    },
    {
        id: 2,
        name: "Canoa Residence",
        image: "/images/canoaResidence.png",
        description:
            "Um espaço pensado para unir conforto, localização e a experiência de viver próximo às belezas do litoral cearense.",
        location: "Canoa Quebrada - CE",
        category: "Loteamento aberto",
        badge: "Oportunidade",
    },
    {
        id: 3,
        name: "Condomínio Recanto da Serra",
        image: "/images/recantodaSerra.png",
        description: "Condomínio fechado próximo à entrada de Aracoiaba.",
        location: "Aracoiaba - CE",
        category: "Condomínio fechado",
        badge: "Conheça o empreendimento",
    },
    {
        id: 4,
        name: "Águas do Vale",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Excelente localização e infraestrutura completa.",
        location: "Guaiúba - CE",
        category: "Loteamento",
    },
    {
        id: 5,
        name: "Residencial Buriti",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Loteamento planejado com lotes a partir de 150m².",
        location: "Pacajus - CE",
        category: "Loteamento",
    },
    {
        id: 6,
        name: "Residencial Boa Vista II",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Lotes planejados em excelente localização.",
        location: "Cascavel - CE",
        category: "Loteamento",
    },
    {
        id: 7,
        name: "Planalto Aquiraz",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Localizado às margens da CE-040.",
        location: "Aquiraz - CE",
        category: "Loteamento",
    },
    {
        id: 8,
        name: "Residencial Uirapuru",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Localizado próximo ao Jardim do Éden.",
        location: "Pacatuba - CE",
        category: "Loteamento",
    },
    {
        id: 9,
        name: "Aeroporto São Benedito",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Loteamento pronto para construir com lotes a partir de 150m².",
        location: "São Benedito - CE",
        category: "Loteamento",
    },
    {
        id: 10,
        name: "Sol Nascente",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Próximo à Cohab, com obras concluídas e pronto para construir.",
        location: "Cascavel - CE",
        category: "Loteamento",
    },
    {
        id: 11,
        name: "Sol Nascente Exp.",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Lotes planejados e ótima localização.",
        location: "Cascavel - CE",
        category: "Loteamento",
    },
    {
        id: 12,
        name: "Aeroporto Crateús",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Infraestrutura completa e lotes prontos para construir.",
        location: "Crateús - CE",
        category: "Loteamento",
    },
    {
        id: 13,
        name: "Tamboril Ville",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Lotes a partir de 150m² prontos para construir.",
        location: "Tamboril - CE",
        category: "Loteamento",
    },
    {
        id: 14,
        name: "Brisas da Mina",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Lotes planejados com excelente localização e infraestrutura.",
        location: "Ipu - CE",
        category: "Loteamento",
    },
    {
        id: 15,
        name: "Mirante Nova Russas",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Lotes a partir de 150m² prontos para construir.",
        location: "Nova Russas - CE",
        category: "Loteamento",
    },
    {
        id: 16,
        name: "Nova Russas II",
        image: "/images/canoaResidence.png",
        imagePlaceholder: true,
        description: "Infraestrutura completa e lotes prontos para construir.",
        location: "Nova Russas - CE",
        category: "Loteamento",
    },
    {
        id: 17,
        name: "Cidade Universitária Leste",
        image: "/images/caminhodaPraia.png",
        imagePlaceholder: true,
        description: "Localização estratégica próxima à BR-226 e universidade.",
        location: "Crateús - CE",
        category: "Loteamento",
    },
];
