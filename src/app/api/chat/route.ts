import { portfolioAnswer } from "@/lib/chatbot/portfolio";
import { NextResponse } from "next/server";
import { chatRequestSchema, type ChatResponse } from "@/lib/chatbot/types";
import { getKeywordResponse } from "@/lib/chatbot/keywords";
import { generateChatResponse } from "@/lib/chatbot/groq";

export async function POST(request: Request) {
    const payload = await request.json().catch(() => null);
    const parsed = chatRequestSchema.safeParse(payload);

    if (!parsed.success) return NextResponse.json({ error: "Mensagem inválida." }, { status: 400 });

    const { message, history } = parsed.data;
    const keywordResponse = portfolioAnswer(message, history) ?? getKeywordResponse(message, history.length > 0);
    if (keywordResponse) return NextResponse.json({ response: keywordResponse, source: "keywords" } satisfies ChatResponse);

    try {
        const response = await generateChatResponse(parsed.data);
        return NextResponse.json({ response, source: "groq" } satisfies ChatResponse);
    } catch {
        const normalized = message.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
        const shortReply = /^(?:sim|nao|pode ser|pode|quero|nao quero|isso|isso mesmo)$/.test(normalized);
        const response = shortReply ? "Você pode me dizer um pouco mais sobre o que gostaria de consultar?" : "Não consegui responder agora. Você pode tentar novamente ou falar com nossa equipe pelo WhatsApp (85) 3467-5705.";
        return NextResponse.json({ response, source: "fallback" } satisfies ChatResponse);
    }
}
