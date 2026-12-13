import { z } from "zod";

export const MAX_HISTORY = 8;

const historyMessageSchema = z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().trim().min(1).max(2000),
}).strict();

export const chatRequestSchema = z.object({
    message: z.string().trim().min(1).max(500),
    history: z.array(historyMessageSchema).max(MAX_HISTORY).default([]),
}).strict();

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatResponse = { response: string; source: "keywords" | "groq" | "fallback" };
