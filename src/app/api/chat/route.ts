import { NextResponse } from "next/server";

import { chatRequestSchema, type ChatResponse } from "@/lib/chatbot/types";
import { getKeywordResponse } from "@/lib/chatbot/keywords";
import { generateChatResponse } from "@/lib/chatbot/groq";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = chatRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Mensagem inválida." }, { status: 400 });
  }

  const { message } = parsed.data;
  const keywordResponse = getKeywordResponse(message);

  if (keywordResponse) {
    return NextResponse.json({ response: keywordResponse, source: "keywords" } satisfies ChatResponse);
  }

  try {
    const response = await generateChatResponse(message);

    return NextResponse.json({ response, source: "groq" } satisfies ChatResponse);
  } catch {
    return NextResponse.json({
      response: "Não consegui responder neste momento. Por favor, tente novamente ou entre em contato com nossa equipe.",
      source: "fallback",
    } satisfies ChatResponse);
  }
}
