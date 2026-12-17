import { GoogleGenAI } from "@google/genai";

export const GEMINI_FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-flash-lite-latest",
] as const;

const DEFAULT_TIMEOUT_MS = 18000;

export type GeminiInputPart =
  | { type: "text"; text: string }
  | { type: "image"; data: string; mime_type: string };

export function getGeminiApiKey(): string {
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
  return apiKey;
}

export function getCandidateModels(): string[] {
  const configured = process.env.GEMINI_MODEL?.trim();
  if (
    configured &&
    !/^gemini-(1\.5|2\.0|2\.5)/i.test(configured) &&
    configured !== "gemini-4-hydrogen"
  ) {
    return Array.from(new Set([configured, ...GEMINI_FALLBACK_MODELS]));
  }
  return [...GEMINI_FALLBACK_MODELS];
}

function isAuthKeyError(err: unknown): boolean {
  const e = err as { status?: number; code?: number; message?: string };
  const status = Number(e?.status || e?.code || 0);
  const msg = String(e?.message || "").toUpperCase();
  return (
    status === 401 ||
    msg.includes("API_KEY_INVALID") ||
    msg.includes("API KEY NOT VALID")
  );
}

export function extractJsonFromText<T>(rawText: string | null | undefined): T {
  const text = (rawText ?? "").trim();
  if (!text) {
    throw new Error("Yapay zeka boş yanıt döndürdü.");
  }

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
    throw new Error(
      "Yapay zeka yanıtı geçerli JSON formatında ayrıştırılamadı."
    );
  }
}

async function runSingleStructuredCall(params: {
  apiKey: string;
  model: string;
  parts: GeminiInputPart[];
  systemInstruction?: string;
  schema: Record<string, unknown>;
  timeoutMs: number;
}): Promise<string> {
  const isV1BetaOnly = params.model.endsWith("-latest");
  const ai = isV1BetaOnly
    ? new GoogleGenAI({
        apiKey: params.apiKey,
        apiVersion: "v1beta",
        httpOptions: { timeout: params.timeoutMs },
      })
    : new GoogleGenAI({
        apiKey: params.apiKey,
        httpOptions: { timeout: params.timeoutMs },
      });

  const inputPayload = isV1BetaOnly
    ? params.parts
    : [
        {
          type: "user_input",
          content: params.parts,
        },
      ];

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  try {
    const requestPromise = ai.interactions.create({
      model: params.model,
      store: false,
      ...(params.systemInstruction
        ? { system_instruction: params.systemInstruction }
        : {}),
      input: inputPayload as Parameters<
        typeof ai.interactions.create
      >[0]["input"],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: params.schema,
      },
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(
        () => reject(new Error(`${params.model} yanıt süresi aşıldı.`)),
        params.timeoutMs
      );
    });

    const interaction = await Promise.race([requestPromise, timeoutPromise]);
    return interaction.output_text || "";
  } finally {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  }
}

export async function runGeminiStructuredJson<T>(params: {
  parts: GeminiInputPart[];
  systemInstruction?: string;
  schema: Record<string, unknown>;
  timeoutMs?: number;
}): Promise<T> {
  const apiKey = getGeminiApiKey();
  const models = getCandidateModels();
  const timeoutMs = params.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  let lastError: Error | null = null;

  for (const modelName of models) {
    try {
      const output = await runSingleStructuredCall({
        apiKey,
        model: modelName,
        parts: params.parts,
        systemInstruction: params.systemInstruction,
        schema: params.schema,
        timeoutMs,
      });
      return extractJsonFromText<T>(output);
    } catch (err) {
      if (isAuthKeyError(err)) {
        throw new Error(
          "GEMINI_API_KEY geçersiz görünüyor. Lütfen Vercel → Environment Variables içindeki anahtarı kontrol edin."
        );
      }
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`[Gemini] Model başarısız (${modelName}): ${message}`);
      lastError = err instanceof Error ? err : new Error(message);
    }
  }

  throw new Error(
    `Yapay zeka modelleri şu anda yanıt veremedi (${models.join(" → ")}): ${
      lastError?.message || "Bilinmeyen hata"
    }`
  );
}
