import { portfolioKnowledge } from "./portfolio";
import { developments, describeDevelopment, developmentCommercialNotice, developmentMunicipalityCount } from "@/lib/developments";
import { contactInfo } from "@/lib/contact-info";
import { privacySummary } from "@/lib/privacy";
import { careerSummary } from "@/lib/careers";
import { blogPosts } from "@/lib/blog-posts";
import { customerFaq, formatCustomerFaq } from "@/lib/customer-faq";

export const CHATBOT_KNOWLEDGE = `
Empresa: Moura Urbanismo, atuação no mercado imobiliário há mais de duas décadas, conforme a página Sobre Nós. Atua em diferentes regiões do Ceará, incluindo Quixadá, Redenção, Acaraú, Ibiapina, Ipu, Fortaleza e região metropolitana. Esses municípios representam a atuação histórica, não disponibilidade atual.
A página Sobre Nós apresenta missão, visão, valores (integridade, comprometimento, valorização humana, superação de resultados, melhoria contínua, inovação e sustentabilidade), história, presença regional e acesso à página Trabalhe Conosco. O catálogo atual reúne ${developments.length} empreendimentos, ${developmentMunicipalityCount} municípios e ${new Set(developments.map(({ region }) => region)).size} regiões comerciais. Esses totais não são números históricos de entregas nem disponibilidade de lotes.
${portfolioKnowledge}
Empreendimentos em destaque no catálogo do site (consulta de 15/12/2026):
${developments.map((development) => describeDevelopment(development)).join("\n\n")}
${developmentCommercialNotice}
A infraestrutura divulgada não é garantia de obra concluída; use percentuais somente quando informados e com ressalva de atualização. O catálogo não é estoque em tempo real. A parcela inicial não é preço total nem simulação personalizada; não multiplique a parcela pelo prazo para inferir o preço do terreno. Quando houver divergência (Brisas da Mina, Recanto da Serra e identificação de Caminhos da Praia Exp.), informe a divergência e encaminhe para confirmação. Cidade Universitária e Cidade Universitária Leste, assim como Sol Nascente e Sol Nascente Exp., são empreendimentos distintos.
Procedimentos de atendimento ao cliente (FAQ oficial informado pela equipe):
${customerFaq.map((item) => `${item.question}:\n${formatCustomerFaq(item)}`).join("\n\n")}
Blog do site: artigos demonstrativos sobre construção, investimentos, mercado imobiliário, documentação e qualidade de vida. Temas disponíveis: ${blogPosts.map(({ title }) => title).join("; ")}. Não trate os artigos como promessa de valorização ou aconselhamento personalizado.
Carreiras: ${careerSummary}
Privacidade: ${privacySummary}
Atendimento: WhatsApp ${contactInfo.phone}; telefone adicional ${contactInfo.secondaryPhone}. Endereço informado da Moura Urbanismo: ${contactInfo.address}. A página Contato apresenta o mapa, canais oficiais e FAQ. O formulário ainda está em implantação e não envia mensagens. Encaminhe questões comerciais específicas, contratos, boletos e documentos para a equipe. Não gere boletos nem solicite dados pessoais.
`.trim();
