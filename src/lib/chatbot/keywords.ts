import { CHAT_INTENTS, QUICK_QUESTIONS } from "@/components/layout/ChatBot/chatbot.data";
import { normalizeText } from "@/components/layout/ChatBot/chatbot.utils";

export function getKeywordResponse(message: string, hasHistory = false): string | null {
    const normalized = normalizeText(message);
    const question = QUICK_QUESTIONS.find((item) => normalizeText(item.question) === normalized);
    const intent = CHAT_INTENTS.find((item) => item.keywords.some((keyword) => normalizeText(keyword) === normalized) || (question && item.id === (question.id === "atendimento" ? "contato" : question.id)));
    if (!intent) return null;
    if (hasHistory && !["boleto", "contato", "agradecimento"].includes(intent.id) && !(question && ["empreendimentos", "localizacao"].includes(question.id))) return null;
    return intent.response;
}
