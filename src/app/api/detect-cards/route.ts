import { NextResponse } from "next/server";
import { TAROT_DECK, findCardByName, getCardById } from "@/data/tarot-deck";
import { isRequestAuthorized } from "@/lib/access-guard";
import {
  extractJsonFromText,
  getGeminiClient,
  getGeminiModel,
} from "@/lib/gemini";

interface DetectRequest {
  imageBase64?: string;
  mimeType?: string;
  expectedSpreadId?: string;
}

interface RawDetectedCard {
  cardId: string;
  cardNameEn?: string;
  isReversed: boolean;
  positionOrder: number;
  confidence?: "high" | "medium" | "low";
  notes?: string;
}

interface RawDetectResponse {
  cards: RawDetectedCard[];
  suggestedSpreadId?: string;
  layoutSummary?: string;
}

const VALID_CARD_LIST = TAROT_DECK.map(
  (c) => `${c.id}: ${c.nameEn} (${c.nameTr})`
).join("\n");

const DETECT_SCHEMA = {
  type: "object",
  properties: {
    cards: {
      type: "array",
      description: "Fotoğrafta görülen tüm tarot kartları dizilim sırasına göre.",
      items: {
        type: "object",
        properties: {
          cardId: {
            type: "string",
            description: "Kanonik kart kimliği (örn. major-19, cups-02, swords-10).",
          },
          cardNameEn: { type: "string" },
          isReversed: {
            type: "boolean",
            description: "Kart masada izleyiciye göre baş aşağı (ters) duruyorsa true.",
          },
          positionOrder: {
            type: "integer",
            description: "Soldan sağa / üstten alta açılım sırası (1'den başlar).",
          },
          confidence: {
            type: "string",
            enum: ["high", "medium", "low"],
          },
          notes: {
            type: "string",
            description: "Varsa kısa görsel tespit notu (Türkçe).",
          },
        },
        required: ["cardId", "isReversed", "positionOrder"],
      },
    },
    suggestedSpreadId: {
      type: "string",
      enum: [
        "tek-kart",
        "uc-kart",
        "kelt-haci",
        "ask-iliski",
        "karar-iki-secenek",
        "haftalik",
        "aylik",
        "zihin-beden-ruh",
        "kariyer-yol",
        "at-nali",
        "serbest",
      ],
    },
    layoutSummary: {
      type: "string",
      description: "Kartların masadaki dizilimini özetleyen tek cümlelik Türkçe açıklama.",
    },
  },
  required: ["cards", "suggestedSpreadId", "layoutSummary"],
};

export async function POST(req: Request) {
  if (!(await isRequestAuthorized())) {
    return NextResponse.json(
      { error: "Bu özellik için önce davet kodunu girmelisin." },
      { status: 401 }
    );
  }

  let body: DetectRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz istek formatı." },
      { status: 400 }
    );
  }

  const { imageBase64, mimeType = "image/jpeg", expectedSpreadId } = body;
  if (!imageBase64 || imageBase64.length < 100) {
    return NextResponse.json(
      { error: "Lütfen geçerli bir tarot masası fotoğrafı yükleyin." },
      { status: 400 }
    );
  }

  try {
    const ai = getGeminiClient();
    const model = getGeminiModel();

    const prompt = [
      "Sen uzman bir Rider-Waite-Smith Tarot görsel tanıma asistanısın.",
      "Sana tek karede fiziksel Rider-Waite-Smith tarot kartlarının bulunduğu bir masa fotoğrafı gönderiliyor.",
      expectedSpreadId && expectedSpreadId !== "auto"
        ? `Kullanıcının seçtiği beklenen açılım kimliği: ${expectedSpreadId}.`
        : "Kullanıcı açılımı otomatik algılamanı istedi.",
      "",
      "Görevin:",
      "1. Fotoğraftaki TÜM açık tarot kartlarını tek tek tespit et (1 karttan 10+ karta kadar olabilir).",
      "2. Her kartı aşağıdaki kanonik 78 Rider-Waite-Smith kart listesinden en doğru `cardId` ile eşleştir.",
      "3. Her kartın kameraya/izleyiciye göre DÜZ (isReversed: false) mü yoksa BAŞ AŞAĞI / TERS (isReversed: true) mi durduğunu illüstrasyona ve varsa alttaki/üstteki yazıya bakarak dikkatle belirle.",
      "4. Kartları masadaki açılım sırasına göre numaralandır (`positionOrder`: 1, 2, 3...). Yan yana dizilimlerde soldan sağa, üstten alta; Kelt Haçı diziliminde merkezdeki çapraz çift (1, 2) ve etrafındaki haç (3 alt, 4 sol, 5 üst, 6 sağ) ile sağdaki sütun (7 alttan 10 üste) sırasını izle.",
      "5. Kart sayısına ve geometrisine göre en uygun `suggestedSpreadId` değerini seç.",
      "",
      "Kanonik 78 Kart Listesi:",
      VALID_CARD_LIST,
    ].join("\n");

    const interaction = await ai.interactions.create({
      model,
      store: false,
      input: [
        { type: "text", text: prompt },
        {
          type: "image",
          data: imageBase64,
          mime_type: mimeType,
        },
      ],
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: DETECT_SCHEMA,
      },
    });

    const parsed = extractJsonFromText<RawDetectResponse>(interaction.output_text);

    const resolvedCards = (parsed.cards ?? [])
      .sort((a, b) => (a.positionOrder ?? 0) - (b.positionOrder ?? 0))
      .map((item, idx) => {
        const matched =
          getCardById(item.cardId) ??
          (item.cardNameEn ? findCardByName(item.cardNameEn) : undefined);

        if (!matched) return null;

        return {
          cardId: matched.id,
          isReversed: Boolean(item.isReversed),
          positionOrder: idx + 1,
          confidence: item.confidence ?? "medium",
          notes: item.notes ?? "",
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return NextResponse.json({
      cards: resolvedCards,
      suggestedSpreadId: parsed.suggestedSpreadId || "serbest",
      layoutSummary:
        parsed.layoutSummary ||
        `${resolvedCards.length} adet Rider-Waite-Smith kartı algılandı.`,
    });
  } catch (err) {
    console.error("detect-cards error:", err);
    const message =
      err instanceof Error
        ? err.message
        : "Kartlar fotoğraftan algılanırken bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
