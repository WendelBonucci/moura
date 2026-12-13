import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";
import { CHATBOT_PROMPT } from "./prompt";

export async function generateChatResponse(message: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  const model = process.env.GROQ_MODEL;

  if (!apiKey || !model) throw new Error("Groq não configurado.");

  const groq = createGroq({ apiKey });
  const { text } = await generateText({
    model: groq(model),
    system: CHATBOT_PROMPT,
    prompt: message,
    maxOutputTokens: 400,
    maxRetries: 0,
    abortSignal: AbortSignal.timeout(15000),
  });

  if (!text.trim()) throw new Error("Resposta vazia.");
  return text.trim();
}
