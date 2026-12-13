import { NextResponse } from "next/server";
import { chatRequestSchema, type ChatResponse } from "@/lib/chatbot/types";
import { getKeywordResponse } from "@/lib/chatbot/keywords";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = chatRequestSchema.safeParse(payload);

  if (!parsed.success) return NextResponse.json({ error: "Mensagem inválida." }, { status: 400 });

  const response = getKeywordResponse(parsed.data.message);
  if (response) return NextResponse.json({ response, source: "keywords" } satisfies ChatResponse);

  return NextResponse.json({ response: "Para informações específicas, consulte a seção Contato do site.", source: "fallback" } satisfies ChatResponse);
}
