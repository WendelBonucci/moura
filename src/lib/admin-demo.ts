export type Period = "7" | "30" | "90";
export type MailCategory = "comercial" | "rh";
export type MailStatus = "Novo" | "Em análise" | "Concluído";

export type DemoMessage = {
    id: string;
    category: MailCategory;
    name: string;
    email: string;
    subject: string;
    preview: string;
    date: string;
    status: MailStatus;
    resume?: string;
};

export const demoMessages: DemoMessage[] = [
    { id: "C001", category: "comercial", name: "Cliente demonstrativo 01", email: "cliente01@example.com", subject: "Interesse no Vista do Vale", preview: "Gostaria de conhecer as opções de lotes e as condições de parcelamento do Residencial Vista do Vale.", date: "15/12/2026", status: "Novo" },
    { id: "R001", category: "rh", name: "Candidato demonstrativo 01", email: "candidato01@example.com", subject: "Auxiliar Administrativo", preview: "Tenho interesse na área administrativa e gostaria de participar do processo seletivo.", date: "15/12/2026", status: "Novo", resume: "curriculo-exemplo.pdf" },
    { id: "C002", category: "comercial", name: "Cliente demonstrativo 02", email: "cliente02@example.com", subject: "Informações sobre Canoa Residence", preview: "Gostaria de saber mais sobre localização, metragem e condições comerciais.", date: "14/12/2026", status: "Em análise" },
    { id: "R002", category: "rh", name: "Candidato demonstrativo 02", email: "candidato02@example.com", subject: "Auxiliar Contábil", preview: "Gostaria de apresentar meu perfil profissional para a área contábil.", date: "14/12/2026", status: "Em análise", resume: "curriculo-exemplo.pdf" },
    { id: "C003", category: "comercial", name: "Cliente demonstrativo 03", email: "cliente03@example.com", subject: "Consulta de lote em Crateús", preview: "Tenho interesse em conhecer a Cidade Universitária Leste.", date: "13/12/2026", status: "Concluído" },
    { id: "R003", category: "rh", name: "Candidato demonstrativo 03", email: "candidato03@example.com", subject: "Recepcionista", preview: "Gostaria de conhecer oportunidades na área de recepção.", date: "13/12/2026", status: "Novo", resume: "curriculo-exemplo.pdf" },
    { id: "R004", category: "rh", name: "Candidato demonstrativo 04", email: "candidato04@example.com", subject: "Cobrança", preview: "Tenho interesse em atividades de atendimento e cobrança.", date: "12/12/2026", status: "Concluído", resume: "curriculo-exemplo.pdf" },
    { id: "C004", category: "comercial", name: "Cliente demonstrativo 04", email: "cliente04@example.com", subject: "Visita a um empreendimento", preview: "Gostaria de receber orientações para visitar um loteamento no litoral.", date: "12/12/2026", status: "Novo" },
];

const samplePeriods = {
    "7": { labels: ["09/12", "10/12", "11/12", "12/12", "13/12", "14/12", "15/12"], views: [320, 410, 380, 490, 380, 610, 650], visitors: 1920, whatsapp: 87, mia: 145, leads: 32, sales: [1, 0, 2, 1, 0, 2, 1], revenue: [52000, 0, 96000, 48000, 0, 104000, 56000] },
    "30": { labels: ["16–21/11", "22–27/11", "28/11–03/12", "04–09/12", "10–15/12"], views: [1800, 2100, 2360, 2640, 3010], visitors: 7450, whatsapp: 342, mia: 618, leads: 126, sales: [4, 5, 6, 5, 7], revenue: [192000, 240000, 306000, 250000, 356000] },
    "90": { labels: ["17/09–16/10", "17/10–15/11", "16/11–15/12"], views: [8210, 10450, 11910], visitors: 19400, whatsapp: 870, mia: 1530, leads: 310, sales: [18, 23, 27], revenue: [870000, 1150000, 1344000] },
} satisfies Record<Period, { labels: string[]; views: number[]; visitors: number; whatsapp: number; mia: number; leads: number; sales: number[]; revenue: number[] }>;

export function getDemoMetrics(period: Period) {
    const data = samplePeriods[period];
    const views = data.views.reduce((sum, value) => sum + value, 0);
    const sales = data.sales.reduce((sum, value) => sum + value, 0);
    const revenue = data.revenue.reduce((sum, value) => sum + value, 0);
    return { ...data, totalViews: views, totalSales: sales, totalRevenue: revenue, averageSale: sales ? revenue / sales : 0, conversion: data.leads ? sales / data.leads * 100 : 0 };
}

export const demoPageShares = [
    { label: "Página inicial", path: "/", share: 36 },
    { label: "Empreendimentos", path: "/development", share: 31 },
    { label: "Blog", path: "/blog", share: 12 },
    { label: "Trabalhe Conosco", path: "/trabalhe-conosco", share: 10 },
    { label: "Contato", path: "/contato", share: 7 },
    { label: "Outras páginas", path: "", share: 4 },
];

export const demoChannels = [
    { label: "Pesquisa orgânica", share: 42 },
    { label: "Acesso direto", share: 28 },
    { label: "Redes sociais", share: 21 },
    { label: "Outros canais", share: 9 },
];

export const demoSales = [
    { id: "S001", development: "Residencial Vista do Vale", lot: "Lote de exemplo A", value: 56000, status: "Concluída", date: "15/12/2026" },
    { id: "S002", development: "Canoa Residence", lot: "Lote de exemplo B", value: 68000, status: "Em negociação", date: "14/12/2026" },
    { id: "S003", development: "Cidade Universitária Leste", lot: "Lote de exemplo C", value: 48000, status: "Concluída", date: "14/12/2026" },
    { id: "S004", development: "Residencial Buriti", lot: "Lote de exemplo D", value: 52000, status: "Proposta", date: "13/12/2026" },
    { id: "S005", development: "Vila Oceano", lot: "Lote de exemplo E", value: 72000, status: "Em negociação", date: "12/12/2026" },
];
