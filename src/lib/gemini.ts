import { GoogleGenAI } from "@google/genai";

export function getGeminiClient(): GoogleGenAI {
  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ""
  ).trim();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY ortam değişkeni tanımlı değil. Vercel → Settings → Environment Variables bölümüne GEMINI_API_KEY ekleyip Redeploy yapın (yereldeyseniz .env.local dosyasını kaydedip sunucuyu yeniden başlatın)."
    );
  }
  return new GoogleGenAI({ apiKey });
}

export function getGeminiModel(): string {
  const configured = process.env.GEMINI_MODEL?.trim();
  if (!configured) return "gemini-4-hydrogen";
  // Guard against legacy/deprecated 2.5/2.0/1.5 strings if pasted from old guides
  if (/^gemini-(1\.5|2\.0|2\.5)/i.test(configured)) {
    return "gemini-4-hydrogen";
  }
  return configured;
}

export function extractJsonFromText<T>(rawText: string | null | undefined): T {
  const text = (rawText ?? "").trim();
  if (!text) {
    throw new Error("Yapay zeka boş yanıt döndürdü.");
  }

  // Strip optional markdown code fences
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
    }
    throw new Error("Yapay zeka yanıtı geçerli JSON formatında ayrıştırılamadı.");
  }
}
