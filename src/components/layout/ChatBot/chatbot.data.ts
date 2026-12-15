import { developments } from "@/lib/developments";
import { careerRoles } from "@/lib/careers";
import { customerFaq, formatCustomerFaq } from "@/lib/customer-faq";
import type { ChatIntent, QuickQuestion } from "./chatbot.types";

export const CHATBOT_CONFIG = {
    name: "MIA",
    subtitle: "Moura Inteligência Artificial",
    welcome:
        "Olá! Sou a MIA, assistente virtual da Moura Urbanismo. Você procura um terreno ou precisa de ajuda com algum atendimento?",
    fallback:
        "Não tenho essa informação no momento. Nossa equipe pode ajudar pelo WhatsApp (85) 3467-5705.",
};

export const QUICK_QUESTIONS: QuickQuestion[] = [
    {
        id: "empreendimentos",
        label: "Empreendimentos",
        question: "Quais são os empreendimentos da Moura?",
    },
    {
        id: "localizacao",
        label: "Localização",
        question: "Onde ficam os empreendimentos?",
    },
    {
        id: "pagamento",
        label: "Pagamento",
        question: "Quais são as condições de pagamento?",
    },
    {
        id: "atendimento",
        label: "Atendimento",
        question: "Como posso falar com um atendente?",
    },
];

const catalogResponse = `Temos ${developments.length} empreendimentos no catálogo:\n\n${developments.map(({ name, location }) => `- **${name}** — ${location ?? "Localização não informada"}`).join("\n")}\n\nQual deles você gostaria de conhecer melhor?`;

export const CHAT_INTENTS: ChatIntent[] = [
    {
        id: "saudacao",
        keywords: [
            "oi",
            "ola",
            "bom dia",
            "boa tarde",
            "boa noite",
            "tudo bem",
        ],
        response:
            "Olá! Você procura um terreno para construir ou investir, ou precisa de ajuda com outro assunto?",
        priority: 1,
    },
    {
        id: "empreendimentos",
        keywords: [
            "empreendimento",
            "empreendimentos",
            "loteamento",
            "loteamentos",
            "terreno",
            "terrenos",
            "lote",
            "lotes",
        ],
        response: catalogResponse,
        priority: 3,
    },
    {
        id: "localizacao",
        keywords: [
            "localizacao",
            "localizado",
            "localizados",
            "onde fica",
            "onde ficam",
            "endereco",
            "cidade",
            "regiao",
        ],
        response: catalogResponse,
        priority: 4,
    },
    {
        id: "pagamento",
        keywords: [
            "pagamento",
            "parcelamento",
            "parcela",
            "parcelas",
            "financiamento",
            "entrada",
            "preco",
            "valor",
            "quanto custa",
        ],
        response:
            "O catálogo apresenta parcelas iniciais e prazos de financiamento anunciados, que variam conforme o empreendimento. As condições precisam ser confirmadas com nossa equipe. Qual empreendimento você gostaria de consultar?",
        priority: 4,
    },
    {
        id: "boleto",
        keywords: [
            "boleto",
            "segunda via",
            "2 via",
            "vencimento",
            "fatura",
        ],
        response:
            [...customerFaq.filter((item) => item.question === "2ª Via de Boleto").map(formatCustomerFaq), "Por segurança, não envie documentos ou dados bancários por aqui."].join("\n\n"),
        priority: 5,
    },
    {
        id: "contato",
        keywords: [
            "contato",
            "atendente",
            "atendimento",
            "whatsapp",
            "telefone",
            "sac",
            "falar com alguem",
            "falar com pessoa",
        ],
        response:
            "Você pode falar diretamente com nossa equipe pelo WhatsApp (85) 3467-5705.",
        priority: 4,
    },
    {
        id: "empresa",
        keywords: [
            "sobre a moura",
            "quem e a moura",
            "sobre voces",
            "historia",
            "empresa",
        ],
        response:
            "A Moura Urbanismo atua há mais de duas décadas no mercado imobiliário, com empreendimentos em diferentes regiões do Ceará. Você pode conhecer nossa história na página Sobre Nós.",
        priority: 3,
    },
    {
        id: "carreiras",
        keywords: ["trabalhe conosco", "vagas", "vagas de emprego", "curriculo", "enviar curriculo", "como enviar meu curriculo", "quais sao as vagas"],
        response: `Na página Trabalhe Conosco, disponível no rodapé, você encontra as funções ${careerRoles.map(({ title }) => title).join(", ")}. São exemplos para avaliação da empresa; as vagas não estão confirmadas. O formulário permite testar um PDF de até 5 MB, mas ainda não recebe candidaturas. Não envie dados pessoais pelo chat.`,
        priority: 4,
    },
    {
        id: "agradecimento",
        keywords: [
            "obrigado",
            "obrigada",
            "valeu",
            "agradeco",
        ],
        response:
            "Por nada! Conte comigo se precisar de mais alguma informação.",
        priority: 2,
    },
];