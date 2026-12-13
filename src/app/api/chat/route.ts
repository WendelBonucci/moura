import { NextResponse } from "next/server";
import { chatRequestSchema, type ChatResponse } from "@/lib/chatbot/types";
import { getKeywordResponse } from "@/lib/chatbot/keywords";
import { generateChatResponse } from "@/lib/chatbot/groq";

export async function POST(request: Request) {
    const payload = await request.json().catch(() => null);
    const parsed = chatRequestSchema.safeParse(payload);

    if (!parsed.success) return NextResponse.json({ error: "Mensagem inválida." }, { status: 400 });

    const { message, history } = parsed.data;
    const keywordResponse = getKeywordResponse(message, history.length > 0);
    if (keywordResponse) return NextResponse.json({ response: keywordResponse, source: "keywords" } satisfies ChatResponse);

    try {
        const response = await generateChatResponse(parsed.data);
        return NextResponse.json({ response, source: "groq" } satisfies ChatResponse);
    } catch {
        return NextResponse.json({ response: "Não consegui consultar essa informação agora. Você pode tentar novamente ou falar com nossa equipe pelo WhatsApp (85) 3467-5705.", source: "fallback" } satisfies ChatResponse);
    }
}
