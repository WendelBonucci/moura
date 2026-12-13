import { z } from "zod";

export const chatRequestSchema = z.object({ message: z.string().trim().min(1).max(500) }).strict();

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatResponse = { response: string; source: "keywords" | "groq" | "fallback" };
