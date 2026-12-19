import { NextResponse } from "next/server";
import { DeckType, findCardInDeck, getAnyCardById, getDeckCards } from "@/data/decks";
import { isRequestAuthorized } from "@/lib/access-guard";
import { runGeminiStructuredJson } from "@/lib/gemini";

export const maxDuration = 60;

interface DetectRequest {
  deckType?: DeckType;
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

const VALID_TAROT_LIST = getDeckCards("tarot")
  .map((c) => `${c.id}: ${c.nameEn} (${c.nameTr})`)
  .join("\n");

const VALID_KATINA_LIST = getDeckCards("katina")
  .map((c) => {
    const aliasText = c.aliases?.length ? ` [alternatifler: ${c.aliases.join(", ")}]` : "";
    return `${c.id}: ${c.nameTr} (${c.categoryLabel || ""})${aliasText}`;
  })
  .join("\n");

function buildSchema(deckType: DeckType) {
  const spreadEnum =
    deckType === "katina"
      ? [
          "katina-tek-kart",
          "katina-uc-kart",
          "katina-ask",
          "katina-donus",
          "katina-buyuk-sah",
          "katina-serbest",
        ]
      : [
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
        ];

  return {
    type: "object",
    properties: {
      cards: {
        type: "array",
        description: "Fotoğrafta görülen tüm kartlar dizilim sırasına göre.",
        items: {
          type: "object",
          properties: {
            cardId: {
              type: "string",
              description:
                deckType === "katina"
                  ? "Kanonik Katina kart kimliği (örn. katina-32, katina-37, katina-05)."
                  : "Kanonik Tarot kart kimliği (örn. major-19, cups-02, swords-10).",
            },
            cardNameEn: {
              type: "string",
              description: "Kartın üzerindeki yazılı isim veya İngilizce karşılığı.",
            },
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
        enum: spreadEnum,
      },
      layoutSummary: {
        type: "string",
        description: "Kartların masadaki dizilimini özetleyen tek cümlelik Türkçe açıklama.",
      },
    },
    required: ["cards", "suggestedSpreadId", "layoutSummary"],
  };
}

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

  const {
    deckType = "tarot",
    imageBase64,
    mimeType = "image/jpeg",
    expectedSpreadId,
  } = body;

  if (!imageBase64 || imageBase64.length < 100) {
    return NextResponse.json(
      { error: "Lütfen geçerli bir masa fotoğrafı yükleyin." },
      { status: 400 }
    );
  }

  try {
    const prompt =
      deckType === "katina"
        ? [
            "Sen uzman bir Katina Aşk Destesi (Deste / İzmir Katina Falı) görsel tanıma asistanısın.",
            "Sana tek karede fiziksel ORİJİNAL basılı Katina kartlarının (veya özel çizim Katina kartlarının) bulunduğu bir masa fotoğrafı gönderiliyor.",
            expectedSpreadId && expectedSpreadId !== "auto"
              ? `Kullanıcının seçtiği beklenen açılım kimliği: ${expectedSpreadId}.`
              : "Kullanıcı açılımı otomatik algılamanı istedi.",
            "",
            "Görevin:",
            "1. Fotoğraftaki TÜM açık Katina kartlarını tek tek tespit et (1 karttan 9+ karta kadar olabilir).",
            "2. Her kartın üzerindeki Türkçe/orijinal yazıya, figür portresine (örn. Turan, Tagral, Sultan Urmia, Mida, Attart, Valide, Sunit, Saah, Dare, Gamhat vb.), element rengine/sembolüne (Yakut/Ateş, Zümrüt/Su, Elmas/Hava, Abanoz/Toprak) veya nesne çizimine (Yüzük/Alyans, Tilki, Güneş, Mektup, Yatağan, Deve, Çapa, Nal, Kuşlar, Ev, Kuyu, Yatak vb.) bakarak aşağıdaki 65 kartlık kanonik listeden en doğru `cardId` ile eşleştir.",
            "3. Her kartın kameraya/izleyiciye göre DÜZ (isReversed: false) mü yoksa BAŞ AŞAĞI / TERS (isReversed: true) mi durduğunu dikkatle belirle.",
            "4. Kartları masadaki açılım sırasına göre numaralandır (`positionOrder`: 1, 2, 3...). Yan yana dizilimlerde soldan sağa, 3x3 Büyük Katina/Şah diziliminde üst sıradan alt sıraya soldan sağa sırala.",
            "5. Kart sayısına göre en uygun `suggestedSpreadId` değerini seç (1 -> katina-tek-kart, 3 -> katina-uc-kart, 5 -> katina-ask, 7 -> katina-donus, 9 -> katina-buyuk-sah, diğer -> katina-serbest).",
            "",
            "Kanonik 65 Katina Kartı Listesi:",
            VALID_KATINA_LIST,
          ].join("\n")
        : [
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
            VALID_TAROT_LIST,
          ].join("\n");

    const parsed = await runGeminiStructuredJson<RawDetectResponse>({
      parts: [
        { type: "text", text: prompt },
        {
          type: "image",
          data: imageBase64,
          mime_type: mimeType,
        },
      ],
      schema: buildSchema(deckType),
      timeoutMs: 22000,
    });

    const resolvedCards = (parsed.cards ?? [])
      .sort((a, b) => (a.positionOrder ?? 0) - (b.positionOrder ?? 0))
      .map((item, idx) => {
        const matched =
          getAnyCardById(item.cardId) ??
          (item.cardNameEn ? findCardInDeck(deckType, item.cardNameEn) : undefined) ??
          findCardInDeck(deckType, item.cardId);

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
      suggestedSpreadId:
        parsed.suggestedSpreadId ||
        (deckType === "katina" ? "katina-serbest" : "serbest"),
      layoutSummary:
        parsed.layoutSummary ||
        `${resolvedCards.length} adet ${
          deckType === "katina" ? "Katina" : "Rider-Waite-Smith"
        } kartı algılandı.`,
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
