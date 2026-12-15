import { developments } from "@/lib/developments";
import { contactInfo } from "@/lib/contact-info";
import { privacySummary } from "@/lib/privacy";
import { blogPosts } from "@/lib/blog-posts";
import { customerFaq, formatCustomerFaq } from "@/lib/customer-faq";

export const CHATBOT_KNOWLEDGE = `
Empresa: Moura Urbanismo, atuação no mercado imobiliário há mais de duas décadas, conforme a página Sobre Nós. Atua em diferentes regiões do Ceará, incluindo Quixadá, Redenção, Acaraú, Ibiapina, Ipu, Fortaleza e região metropolitana. Esses municípios representam a atuação histórica, não disponibilidade atual.
Empreendimentos em destaque no catálogo do site:
${developments.map(({ name, category, location, municipality, region, description }) => `- ${name}: ${category}. Localização: ${location ?? "não informada no catálogo"}. Município: ${municipality}. Região comercial: ${region}. ${description}`).join("\n")}
As páginas detalhadas dos empreendimentos ainda estão em desenvolvimento. Informe metragens e características apenas quando constarem expressamente no catálogo. Preços, estoque, condições específicas de parcelamento e detalhes não publicados precisam ser confirmados com a equipe. Os prazos médios de atendimento publicados no FAQ abaixo podem ser informados.
Procedimentos de atendimento ao cliente (FAQ oficial informado pela equipe):
${customerFaq.map((item) => `${item.question}:\n${formatCustomerFaq(item)}`).join("\n\n")}
Blog do site: artigos demonstrativos sobre construção, investimentos, mercado imobiliário, documentação e qualidade de vida. Temas disponíveis: ${blogPosts.map(({ title }) => title).join("; ")}. Não trate os artigos como promessa de valorização ou aconselhamento personalizado.
Privacidade: ${privacySummary}
Atendimento: WhatsApp ${contactInfo.phone}; telefone adicional ${contactInfo.secondaryPhone}. Endereço informado da Moura Urbanismo: ${contactInfo.address}. A página Contato apresenta o mapa, canais oficiais e FAQ. O formulário ainda está em implantação e não envia mensagens. Encaminhe questões comerciais específicas, contratos, boletos e documentos para a equipe. Não gere boletos nem solicite dados pessoais.
`.trim();
