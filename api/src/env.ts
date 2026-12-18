// Gemini settings from api/.env (GEMINI_API_KEY and GEMINI_AI_MODEL)
export const getGeminiApiKey = () => ({
  gemini_api_key: process.env.GEMINI_API_KEY ?? "",
  gemini_model: process.env.GEMINI_AI_MODEL || "gemini-3.5-flash-lite",
});
