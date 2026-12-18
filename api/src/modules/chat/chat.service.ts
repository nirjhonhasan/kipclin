// Service: asks Gemini. The assistant only gives general advice; it never sees records, payments or statistics.
import { GoogleGenAI } from "@google/genai";
import { getGeminiApiKey } from "../../env.ts";
import { getActiveCategories } from "../category/category.service.ts";
import { AppError } from "../../utils/appError.ts";

const MAX_TEXT = 1000;

// Simple rate limit: 10 messages per minute for each user
const sent = new Map<string, number[]>();
function limit(userId: string) {
  const now = Date.now();
  const recent = (sent.get(userId) ?? []).filter((time) => now - time < 60_000);
  if (recent.length >= 10) throw new AppError(429, "You are sending messages too fast. Please wait a minute and try again.");
  sent.set(userId, [...recent, now]);
}

// previousId: the id of the last answer. Gemini keeps the chat on its side (Interactions API), so we do not send the history again.
export async function ask(userId: string, message: unknown, previousId: unknown) {
  const text = typeof message === "string" ? message.trim() : "";
  if (!text) throw new AppError(400, "Type a message first.");
  if (text.length > MAX_TEXT) throw new AppError(400, `Please keep your message under ${MAX_TEXT} characters.`);
  limit(userId);

  const { gemini_api_key, gemini_model } = getGeminiApiKey();
  if (!gemini_api_key) throw new AppError(503, "The assistant is not available right now.");

  const categories = (await getActiveCategories()).map((category) => `${category.name} (BDT ${category.pricePerKg}/kg)`).join(", ");
  const system =
    "You are the KipClin recycling assistant. KipClin collects waste from homes and businesses in Dhaka: the customer requests a pickup, an operator collects and weighs the waste, the customer pays by card, and the waste is recycled. " +
    "Answer only about waste sorting, recycling, preparing waste for pickup and how KipClin works. Politely refuse other topics. " +
    "You have NO access to anyone's requests, payments, prices history or statistics. Never invent them; if asked, say to check the dashboard. " +
    "A pickup request needs at least 5 kg in total. Categories we collect now: " + categories + ". " +
    "Do not ask for personal data. Keep answers short, simple and friendly.";

  try {
    const ai = new GoogleGenAI({ apiKey: gemini_api_key });
    const interaction = await ai.interactions.create({
      model: gemini_model,
      input: text,
      system_instruction: system,
      ...(typeof previousId === "string" && previousId ? { previous_interaction_id: previousId } : {}),
    });
    const reply = interaction.output_text?.trim();
    if (!reply) throw new Error("empty reply");
    return { reply, interactionId: interaction.id };
  } catch (error) {
    console.error("Gemini error:", error instanceof Error ? error.message : error);
    throw new AppError(503, "The assistant is busy right now. Please try again shortly.");
  }
}
