import { CHAT_INTENTS } from "@/components/layout/ChatBot/chatbot.data";

export const CHATBOT_KNOWLEDGE = CHAT_INTENTS.filter(({ id }) => !["saudacao", "agradecimento"].includes(id)).map(({ id, response }) => `${id}: ${response}`).join("\n");
