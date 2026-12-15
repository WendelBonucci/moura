export const blogCategories = ["Investimentos","Construção","Mercado imobiliário","Documentação","Qualidade de vida"] as const;

export type BlogCategory = typeof blogCategories[number];

export type BlogPost = {
    slug: string;
    title: string;
    category: BlogCategory;
    description: string;
    image: string | null;
    sections: { heading: string; body: string }[];
    reference?: string;
};

export const blogPosts: BlogPost[] = [
    {
        "slug": "terreno-ou-casa-pronta",
        "title": "Comprar um terreno e construir ou comprar uma casa pronta?",
        "category": "Construção",
        "description": "Compare os custos, os prazos e a liberdade de personalização antes de escolher o seu próximo imóvel.",
        "image": "/images/caminhodaPraia.png",
        "sections": [
            {
                "heading": "Construir do seu jeito",
                "body": "Comprar um terreno permite escolher o projeto de acordo com as necessidades da família. É possível planejar a distribuição dos cômodos, as áreas externas e futuras ampliações. Essa liberdade exige planejamento: inclua no orçamento projetos, mão de obra, materiais, aprovações e uma reserva para imprevistos."
            },
            {
                "heading": "Comprar uma casa pronta",
                "body": "Uma casa pronta pode facilitar a mudança e tornar mais previsível o custo inicial. Ainda assim, visite o imóvel, confira a documentação e avalie instalações elétricas, hidráulicas e eventuais reformas antes de assumir o compromisso."
            },
            {
                "heading": "Como decidir",
                "body": "Compare o custo total das duas alternativas, não apenas o preço anunciado. Considere o prazo disponível, a localização e o quanto deseja personalizar o imóvel. Se optar por construir, confirme as condições do terreno e as exigências locais antes de iniciar a obra."
            }
        ],
        "reference": "https://mouraonline.com/comprar-um-terreno-e-construir-uma-casa-ou-comprar-uma-casa-pronta/"
    },
    {
        "slug": "casa-mais-tecnologica",
        "title": "Como deixar sua casa mais tecnológica",
        "category": "Qualidade de vida",
        "description": "Conheça soluções de automação residencial que podem facilitar a rotina, com foco em conforto e segurança.",
        "image": null,
        "sections": [
            {
                "heading": "Comece pelo essencial",
                "body": "Lâmpadas inteligentes, tomadas programáveis e sensores de presença são pontos de partida acessíveis. Escolha soluções que resolvam problemas reais da rotina, como controlar a iluminação ou evitar equipamentos ligados desnecessariamente."
            },
            {
                "heading": "Planeje a infraestrutura",
                "body": "Durante a construção, reserve espaços para conduítes, tomadas e pontos de rede. Uma boa distribuição do sinal de internet favorece a integração dos dispositivos e facilita futuras expansões."
            },
            {
                "heading": "Proteja sua privacidade",
                "body": "Prefira dispositivos com atualizações de segurança, use senhas exclusivas e verificação em duas etapas quando disponível. Avalie a compatibilidade entre equipamentos e evite depender de automações para funções essenciais sem uma alternativa manual."
            }
        ],
        "reference": "https://mouraonline.com/conheca-os-itens-para-deixar-sua-casa-mais-tecnologica/"
    },
    {
        "slug": "vantagens-morar-no-interior",
        "title": "Quais as vantagens de morar no interior?",
        "category": "Qualidade de vida",
        "description": "Entenda como o ritmo de vida, o espaço e a proximidade com a natureza podem influenciar sua escolha.",
        "image": "/images/recantodaSerra.png",
        "sections": [
            {
                "heading": "Uma rotina diferente",
                "body": "Cidades do interior podem oferecer um ritmo menos acelerado e maior proximidade com espaços naturais. Para quem busca um quintal, ambientes abertos ou mais tranquilidade, vale conhecer diferentes municípios e avaliar o cotidiano de cada um."
            },
            {
                "heading": "Serviços e deslocamento",
                "body": "Antes da mudança, verifique acesso a escolas, unidades de saúde, comércio, internet e transporte. Se trabalha presencialmente ou de forma remota, considere o deslocamento e a disponibilidade de conexão confiável."
            },
            {
                "heading": "Visite antes de escolher",
                "body": "Conheça a região em horários distintos e converse com moradores. Compare as despesas de moradia e transporte com seu orçamento. A melhor escolha é aquela que combina seus objetivos com a infraestrutura disponível."
            }
        ],
        "reference": "https://mouraonline.com/quais-as-vantagens-de-morar-no-interior/"
    },
    {
        "slug": "investir-em-terrenos-no-ceara",
        "title": "Por que considerar investir em terrenos no Ceará?",
        "category": "Investimentos",
        "description": "Saiba quais fatores analisar ao avaliar um terreno como parte do seu planejamento patrimonial.",
        "image": "/images/image.png",
        "sections": [
            {
                "heading": "Conheça as diferentes regiões",
                "body": "O Ceará reúne áreas litorâneas, metropolitanas e cidades do interior com perfis distintos. A finalidade do investimento deve orientar a escolha: construir, manter o patrimônio ou buscar uma futura revenda."
            },
            {
                "heading": "Avalie custos e riscos",
                "body": "Além do preço de compra, considere impostos, manutenção, documentação e condições de pagamento. A revenda pode levar tempo e a valorização não é garantida. Compare alternativas e preserve uma reserva financeira."
            },
            {
                "heading": "Faça uma análise local",
                "body": "Observe acessos, serviços existentes, projetos de infraestrutura efetivamente confirmados e preços de imóveis comparáveis. Verifique a situação documental e procure orientação profissional antes de comprometer recursos."
            }
        ]
    },
    {
        "slug": "escolher-loteamento-bem-localizado",
        "title": "Como escolher um loteamento com boa localização?",
        "category": "Mercado imobiliário",
        "description": "Aprenda a avaliar mobilidade, infraestrutura e serviços para tomar uma decisão mais consciente.",
        "image": "/images/canoaResidence.png",
        "sections": [
            {
                "heading": "Mobilidade no dia a dia",
                "body": "Considere as distâncias reais até trabalho, escola, comércio e serviços de saúde. Faça o percurso em horários diferentes e observe as condições das vias de acesso."
            },
            {
                "heading": "Infraestrutura existente",
                "body": "Confirme quais serviços estão instalados, quais dependem de obras futuras e quais serão de sua responsabilidade. Verifique energia, abastecimento de água, drenagem e condições do terreno."
            },
            {
                "heading": "Potencial e adequação",
                "body": "Conheça as regras de ocupação e as características da vizinhança. Compare empreendimentos com necessidades semelhantes e não baseie a compra exclusivamente em promessas de valorização."
            }
        ]
    },
    {
        "slug": "loteamento-aberto-ou-condominio",
        "title": "Loteamento aberto ou condomínio fechado: qual escolher?",
        "category": "Mercado imobiliário",
        "description": "Conheça as diferenças práticas entre os dois formatos antes de escolher onde construir.",
        "image": "/images/recantodaSerra.png",
        "sections": [
            {
                "heading": "Loteamento aberto",
                "body": "Em geral, a circulação pelas vias é pública. Avalie a infraestrutura, o entorno e os serviços disponíveis. As regras específicas de construção e manutenção devem ser verificadas nos documentos do empreendimento."
            },
            {
                "heading": "Condomínio fechado",
                "body": "O acesso e o uso de áreas comuns seguem as regras do empreendimento. Podem existir despesas condominiais e normas próprias de construção. Confirme quais serviços e estruturas estão efetivamente previstos."
            },
            {
                "heading": "Compare o custo total",
                "body": "Considere o preço do lote, as despesas recorrentes, as regras de convivência e a liberdade de uso. A escolha depende das preferências da família e das características contratuais e urbanísticas de cada projeto."
            }
        ]
    },
    {
        "slug": "documentos-antes-de-comprar-terreno",
        "title": "O que verificar antes de comprar um terreno?",
        "category": "Documentação",
        "description": "Confira pontos essenciais de documentação, contrato e condições do imóvel antes de comprar.",
        "image": null,
        "sections": [
            {
                "heading": "Identifique o imóvel",
                "body": "Confira a matrícula atualizada, a identificação do lote e a titularidade. Verifique possíveis ônus e a regularidade do empreendimento junto aos órgãos competentes. Solicite esclarecimentos caso haja divergências."
            },
            {
                "heading": "Leia o contrato com atenção",
                "body": "Confira preço, parcelas, índices de reajuste, responsabilidades, prazos e condições de rescisão. Não confunda material publicitário com obrigações contratuais. Peça uma cópia dos documentos antes de assinar."
            },
            {
                "heading": "Procure orientação",
                "body": "Se houver dúvidas sobre registro, tributos ou restrições urbanísticas, consulte o cartório, a prefeitura e um profissional habilitado. Não envie documentos pessoais por canais desconhecidos."
            }
        ]
    },
    {
        "slug": "planejar-construcao-casa-propria",
        "title": "Como planejar a construção da casa própria?",
        "category": "Construção",
        "description": "Organize o orçamento, o projeto e as etapas da obra para reduzir imprevistos.",
        "image": null,
        "sections": [
            {
                "heading": "Defina o projeto e o orçamento",
                "body": "Liste as necessidades da família e estabeleça um limite de gastos. Procure profissionais habilitados para elaborar os projetos e estimar custos, incluindo materiais, serviços, taxas e uma reserva para imprevistos."
            },
            {
                "heading": "Confirme as condições do terreno",
                "body": "Verifique demarcação, topografia, acesso e disponibilidade de serviços. Consulte as regras municipais e do empreendimento, bem como as autorizações necessárias antes de começar."
            },
            {
                "heading": "Organize as etapas",
                "body": "Planeje a execução por fases, acompanhe custos e guarde os comprovantes. Combine com os profissionais responsáveis os critérios de qualidade e os prazos, sabendo que ajustes podem ser necessários durante a obra."
            }
        ]
    },
    {
        "slug": "valorizacao-de-um-terreno",
        "title": "O que influencia na valorização de um terreno?",
        "category": "Investimentos",
        "description": "Entenda os fatores que podem afetar o valor de um lote ao longo do tempo.",
        "image": "/images/caminhodaPraia.png",
        "sections": [
            {
                "heading": "Localização e demanda",
                "body": "A proximidade de serviços, acessos e oportunidades de trabalho pode influenciar a procura por terrenos. Compare imóveis semelhantes na mesma região e observe a oferta disponível."
            },
            {
                "heading": "Infraestrutura e regularidade",
                "body": "Serviços públicos, condições das vias e segurança documental podem afetar a atratividade do imóvel. Diferencie melhorias já realizadas de projetos ainda não confirmados."
            },
            {
                "heading": "Tenha expectativas realistas",
                "body": "A valorização depende também da economia, das condições do mercado e dos custos de manutenção. Não há garantia de retorno. Considere o prazo de investimento e a possibilidade de precisar vender em um momento desfavorável."
            }
        ]
    }
];

export function getBlogPost(slug: string) {
    return blogPosts.find((post) => post.slug === slug);
}

export function getReadingTime(post: BlogPost) {
    const words = [post.description, ...post.sections.flatMap(({ heading, body }) => [heading, body])].join(" ").trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 180));
}

export function filterBlogPosts(category: BlogCategory | "Todos", query: string) {
    const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return blogPosts.filter((post) => (category === "Todos" || post.category === category) && terms.every((term) => normalize([post.title, post.category, post.description].join(" ")).includes(term)));
}
