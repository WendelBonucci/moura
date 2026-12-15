import { developments } from "@/lib/developments";

export const CHATBOT_KNOWLEDGE = `
Empresa: Moura Urbanismo, atuação no mercado imobiliário há mais de duas décadas, conforme a página Sobre Nós. Atua em diferentes regiões do Ceará, incluindo Quixadá, Redenção, Acaraú, Ibiapina, Ipu, Fortaleza e região metropolitana. Esses municípios representam a atuação histórica, não disponibilidade atual.
Empreendimentos em destaque no catálogo do site:
${developments.map(({ name, category, location, description }) => `- ${name}: ${category}. Localização: ${location ?? "não informada no catálogo"}. ${description}`).join("\n")}
As páginas detalhadas dos empreendimentos ainda estão em desenvolvimento. Informe metragens e características apenas quando constarem expressamente no catálogo. Preços, estoque, parcelamento, prazos e demais detalhes precisam ser confirmados com a equipe.
Atendimento: o rodapé do site informa WhatsApp (85) 3467-5705. Encaminhe questões comerciais específicas, contratos, boletos e documentos para a equipe. Não gere boletos nem solicite dados pessoais.
`.trim();
