import { developments, formatDevelopmentPrice, developmentCommercialNotice, type Development } from "../developments";
import { normalizeText } from "./social";
import type { ChatRequest } from "./types";

const sold: Record<string, string[]> = {
    Fortaleza: ["Residencial Acarapé", "Morada Aracapé", "Morada Mondubim", "Dom Almeida Lustosa", "Bom Jardim", "Terras do Mondubim"],
    Aquiraz: ["Residencial Vila Verde"],
    Cascavel: ["Jardim Primavera"],
    Horizonte: ["Residencial Norte Sul"],
    Majorlândia: ["Residencial Caminhos da Praia"],
    Itarema: ["João Batista Rios", "Ieda Rios"],
};

const historyCities = ["Quixadá", "Redenção", "Acaraú", "Ibiapina", "Ipu"];
const infrastructure = "A página oficial informa 100% para rede de água, energia elétrica e pavimentação.";
const extra = [
    ["Pacajus", "Bangué", "Lotes a partir de 142,67 m², com parcelas anunciadas a partir de R$ 344,08 por mês e prazo de até 120 meses. " + infrastructure],
    ["Pacajus", "Costa Leste", "A relação institucional cita o empreendimento, sem detalhes de metragem, preço ou obras."],
    ["Cascavel", "Alto Luminoso", infrastructure],
    ["Cascavel", "Solar Cascavel", "Áreas de 149,16 a 322,60 m², com parcelas anunciadas a partir de R$ 266,49 por mês e prazo de até 120 meses."],
    ["Cascavel", "Novo Boa Vista", "A referência Boa Vista leva ao Novo Boa Vista. Não há confirmação de que corresponda ao Residencial Boa Vista II."],
    ["Eusébio", "Residencial Jardins", infrastructure],
];

const company = {
    historia: "A Moura Empreendimentos e Negócios Imobiliários atua há mais de duas décadas no Ceará. Desenvolve loteamentos e condomínios em Fortaleza, na região metropolitana e no interior. Na escolha de novas áreas, a empresa destaca planejamento, sustentabilidade e desenvolvimento dos municípios.",
    missao: "Desenvolver empreendimentos imobiliários diferenciados, superar as expectativas dos clientes e preservar o meio ambiente.",
    visao: "Ser referência para clientes, colaboradores, comunidade, fornecedores e investidores pela qualidade dos produtos, dos serviços e do relacionamento.",
    valores: "Integridade, comprometimento, valorização humana, superação de resultados, melhoria contínua, inovação e sustentabilidade.",
    lema: "Compromisso que se constrói com confiança.",
};

const contact = "Para confirmar disponibilidade e condições atuais, fale com a equipe pelo WhatsApp (85) 3467-5705.";
const original = "O Residencial Caminhos da Praia, em Majorlândia, consta como **100% vendido**. Caminhos da Praia Exp. é a expansão e tem condições próprias.";
const area = (d: Development) => d.id === 2 ? "Canoa Quebrada" : d.municipality === "Aracati" && d.location?.includes("Majorlândia") ? "Majorlândia" : d.municipality;
const places = [...new Set([...Object.keys(sold), ...extra.map(([city]) => city), ...historyCities, ...developments.flatMap(d => [area(d), d.municipality])])];
const contains = (q: string, label: string) => (" " + q + " ").includes(" " + normalizeText(label) + " ");
const soldList = Object.entries(sold).map(([city, names]) => city + ": " + names.join(", ")).join("\n");

export const portfolioKnowledge = [
    ...Object.entries(company).map(([key, value]) => key + ": " + value),
    "Pilares: experiência no setor imobiliário, solidez do portfólio e seriedade na gestão dos recursos e na escolha de áreas sustentáveis.",
    "Histórico institucional, fora dos totais do catálogo. Empreendimentos 100% vendidos, nunca oferecer como disponíveis:",
    soldList, original,
    "Majorlândia e Canoa Quebrada são localidades de Aracati. Vila Oceano e a expansão ficam em Majorlândia. Canoa Residence fica em Canoa Quebrada.",
    "Referências adicionais, sem confirmação de estoque. Dados complementares consultados em 30/12/2026:",
    ...extra.map(row => row.join(" — ")),
].join("\n");

function cities(q: string) {
    return places.filter(place => contains(q, place));
}

function byPlace(place: string, onlySold: boolean) {
    const names = developments.filter(d => area(d) === place || d.municipality === place).map(d => d.name);
    const more = extra.filter(([city]) => city === place).map(([, name]) => name);
    const past = sold[place] ?? (place === "Aracati" ? sold.Majorlândia : []);
    const lines = ["**" + place + (["Majorlândia", "Canoa Quebrada"].includes(place) ? " · Aracati" : "") + "**"];
    if (!onlySold && names.length) lines.push("No catálogo: " + names.join(", ").replace(/\.$/, "") + ".");
    if (!onlySold && more.length) lines.push("Outras referências da Moura: " + more.join(", ") + ".");
    if (past.length) lines.push("100% vendidos: " + past.join(", ") + ".");
    if (lines.length === 1) lines.push(onlySold ? "Não tenho registro de empreendimentos 100% vendidos nessa localidade." : "A empresa menciona atuação histórica aqui, sem projetos identificados no catálogo atual.");
    return lines.join("\n");
}

function matches(q: string) {
    const expansion = /\b(exp|expansao)\b/.test(q);
    return developments.filter(d => {
        if (d.id === 1 && !expansion) return false;
        if (d.name === "Sol Nascente" && expansion && !/sol nascente .*sol nascente/.test(q)) return false;
        if (d.name === "Cidade Universitária" && contains(q, "Cidade Universitária Leste")) return false;
        return [d.name, ...d.aliases, d.name.replace(/^(Residencial|Condomínio) /, "")].some(alias => alias !== "Canoa Quebrada" && contains(q, alias))
            || (expansion && ((d.id === 1 && contains(q, "Caminhos da Praia")) || (d.name === "Sol Nascente Exp." && contains(q, "Sol Nascente"))));
    });
}

export function portfolioAnswer(message: string, history: ChatRequest["history"]): string | null {
    let q = normalizeText(message);
    if (/\b(boleto|contrato|escritura|atendente|reclamacao|curriculo|telefone|whatsapp|escritorio|sede|horario|documentos|transferencia|segunda via|comparar|compare|diferenca|mais barato|ate r|orcamento)\b/.test(q)) return null;
    const topics = (["missao", "visao", "valores"] as const).filter(key => contains(q, key));
    const institutional = /valores (institucionais|da empresa|da moura)|principios da moura/.test(q) || (q === "valores" && !history.length);
    if (topics.length && (topics.some(t => t !== "valores") || institutional)) {
        return topics.map(t => "**" + ({ missao: "Missão", visao: "Visão", valores: "Valores" })[t] + "**\n" + company[t]).join("\n\n");
    }
    if (/\b(lema|slogan)\b/.test(q)) return company.lema;
    if (/historia da moura|quem e a moura|sobre a moura|quem somos|quem sao voces/.test(q) && !cities(q).length) return company.historia;
    if (/^(em quais cidades a moura atua|onde a moura atua|presenca no ceara|onde a moura esta presente)$/.test(q)) {
        return "O catálogo inclui " + [...new Set(developments.map(d => d.municipality))].join(", ") + ".\n\nA trajetória da Moura também inclui " + places.filter(p => !developments.some(d => d.municipality === p) && !["Majorlândia", "Canoa Quebrada"].includes(p)).join(", ") + ". A presença histórica não indica disponibilidade. Qual cidade você quer consultar?";
    }
    if (/\b(valores|principios) (da moura|da empresa)\b/.test(q)) return company.valores;
    const onlySold = /vendidos|vendidas|esgotados/.test(q) && !/disponiveis|a venda/.test(q);
    const previous = [...history].reverse().find(m => m.role === "user" && !/^(e )?(a |o )?(valor|preco|parcelas?|metragem|prazo|infraestrutura)$/.test(normalizeText(m.content)));
    if (previous && /^(e |qual |quais |quanto |tem |ainda |me fale |me diga )?(a |o |os |as )?(expansao|original|preco|valores|valor|parcelas?|metragem|infraestrutura|disponibilidade|disponivel|prazo|vendidos|quanto custa|tem lote|tem lotes)( dele| dela| la)?$/.test(q)) {
        const prior = normalizeText(previous.content);
        if (contains(q, "vendidos") && cities(prior).length === 1) return byPlace(cities(prior)[0], true);
        if (contains(q, "expansão") && (contains(prior, "Majorlândia") || contains(prior, "Caminhos da Praia"))) q += " caminhos da praia";
        else q = normalizeText((contains(q, "original") ? prior.replace(/\b(expansao|exp)\b/g, "") : prior) + " " + q);
    }
    if (/\b(vs|versus|ambos|compare|comparacao|diferencas|melhor|simulacao|desconto|entrada|visita|reserva|comprar online|reclamacao)\b/.test(q)) return null;
    const local = cities(q);
    if (local.length > 1) return null;
    if (contains(q, "Caminhos da Praia") && !/\b(expansao|exp)\b/.test(q)) return original + " Quer conhecer a expansão?";
    const soldHit = Object.entries(sold).flatMap(([city, names]) => names.map(name => ({city, name}))).find(({name}) => name !== "Residencial Caminhos da Praia" && contains(q, name.replace(/^Residencial /, "")));
    if (soldHit) return "**" + soldHit.name + "**, em " + soldHit.city + ", consta como **100% vendido**. " + contact;
    if (contains(q, "Boa Vista") && !/boa vista (ii|2)|novo boa vista/.test(q)) return "Em Cascavel, o link Boa Vista aponta para **Novo Boa Vista**, e o catálogo cita **Residencial Boa Vista II**. Qual nome aparece no seu anúncio?";
    const additional = extra.filter(([,name]) => contains(q, name.replace(/^Residencial /, "")));
    const catalog = matches(q.replace(/boa vista 2\b/g,"boa vista ii"));
    if (additional.length + catalog.length > 1) return null;
    if (additional.length) {
        const [city, name, details] = additional[0];
        return "**" + name + " · " + city + "**\n" + details + "\n\nReferência de 30/12/2026. " + contact;
    }
    if (catalog.length) {
        const d = catalog[0];
        if (local.length && ![area(d),d.municipality].includes(local[0])) return null;
        const note = d.id === 1 ? original + "\n\n" : "";
        const query = normalizeText(message);
        const size = d.minArea === null ? "Metragem a confirmar." : "Lotes a partir de " + d.minArea.toLocaleString("pt-BR") + " m².";
        const payment = (d.monthlyCents === null ? "Parcela inicial a confirmar." : "Parcelas a partir de " + formatDevelopmentPrice(d.monthlyCents) + " por mês.") + " Prazo anunciado de até " + d.maxInstallments + " parcelas.";
        const works = [d.infrastructure.length ? "Infraestrutura divulgada: " + d.infrastructure.join(", ") + ". A lista não garante a conclusão das obras." : "Infraestrutura a confirmar.", d.workStatus].filter(Boolean).join(" ");
        const details: string[] = [];
        if (/\b(metragem|tamanho|area|metros|m2)\b/.test(query)) details.push(size);
        if (/\b(preco|valor|valores|parcelas?|quanto|custa|prazo|financiamento)\b/.test(query)) details.push(payment);
        if (/\b(infraestrutura|obras|andamento|pavimentacao|agua|energia)\b/.test(query)) details.push(works);
        if (/\b(onde|localizacao|perto|proximo)\b/.test(query)) details.push(d.description, ...d.landmarks);
        if (!details.length) details.push(d.description, size, payment, works);
        if (d.ownFinancing && details.includes(payment)) details.push("A página informa financiamento próprio.");
        if (d.sourceNote && d.id !== 1) details.push(d.sourceNote);
        return note + "**" + d.name + " · " + (d.location ?? d.municipality) + "**\n" + details.join(" ") + "\n\n" + developmentCommercialNotice + " WhatsApp (85) 3467-5705.";
    }
    if (local.length && !/\b(mais|quanto|menor|maior|prazo|preco|valor|parcelas|metragem|endereco|como chegar|pagamento|financiamento)\b/.test(q)) {
        return byPlace(local[0], onlySold) + (onlySold ? "" : "\n\n" + contact);
    }
    if (onlySold && /quais|liste|todos|vendidos$/.test(q) && !/\b(em|no|na)\b/.test(q)) return "Constam como **100% vendidos** no histórico da Moura:\n" + soldList;
    return null;
}
