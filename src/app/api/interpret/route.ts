import { NextResponse } from "next/server";
import { getSpreadById } from "@/data/spreads";
import { getCardById } from "@/data/tarot-deck";
import { isRequestAuthorized } from "@/lib/access-guard";
import {
  extractJsonFromText,
  getGeminiClient,
  getGeminiModel,
} from "@/lib/gemini";

interface CardPayload {
  cardId: string;
  isReversed: boolean;
  positionName: string;
}

interface InterpretRequest {
  mode: "initial" | "followup";
  spreadId: string;
  question?: string;
  cards: CardPayload[];
  previousReading?: {
    title?: string;
    coreMessage?: string;
    cardInsights?: Array<{
      positionName: string;
      cardName: string;
      isReversed: boolean;
      interpretation: string;
    }>;
    innerGuidance?: string;
  };
  chatHistory?: Array<{ role: "user" | "assistant"; content: string }>;
  followUpQuestion?: string;
}

const INITIAL_SCHEMA = {
  type: "object",
  properties: {
    title: {
      type: "string",
      description: "Açılıma özel kısa, şiirsel olmayan sade Türkçe başlık.",
    },
    coreMessage: {
      type: "string",
      description:
        "Tüm açılımın ana fikrini ve kartların birbiriyle kurduğu hikayeyi anlatan 2-3 cümlelik net özet.",
    },
    cardInsights: {
      type: "array",
      items: {
        type: "object",
        properties: {
          positionName: { type: "string" },
          cardName: { type: "string" },
          isReversed: { type: "boolean" },
          interpretation: {
            type: "string",
            description:
              "Bu pozisyondaki kartın düz/ters yönünü ve soruya bağlantısını anlatan modern, psikolojik ve somut yorum (2-4 cümle).",
          },
        },
        required: ["positionName", "cardName", "isReversed", "interpretation"],
      },
    },
    innerGuidance: {
      type: "string",
      description:
        "Kullanıcının günlük hayatında uygulayabileceği yapıcı, güçlendirici içsel rehberlik ve somut bakış açısı (2-3 cümle).",
    },
    suggestedFollowUps: {
      type: "array",
      items: { type: "string" },
      description: "Kullanıcının tek dokunuşla sorabileceği 3 kısa Türkçe devam sorusu.",
    },
  },
  required: [
    "title",
    "coreMessage",
    "cardInsights",
    "innerGuidance",
    "suggestedFollowUps",
  ],
};

const FOLLOWUP_SCHEMA = {
  type: "object",
  properties: {
    answer: {
      type: "string",
      description:
        "Mevcut açılımdaki kartları ve pozisyonları referans alarak verilen sıcak, net, psikolojik rehberlik yanıtı.",
    },
    suggestedFollowUps: {
      type: "array",
      items: { type: "string" },
      description: "Sohbeti sürdürebilecek 2 veya 3 kısa Türkçe öneri sorusu.",
    },
  },
  required: ["answer", "suggestedFollowUps"],
};

const SYSTEM_INSTRUCTION = `Sen Ay & Güneş Tarot uygulamasının rehber yorumcususun.
Tarzın:
- Ağdalı, eski, kehanetçi veya korkutucu mistik klişelerden ("büyük kısmet kapında", "kara bulutlar çöküyor", "kaderin ağları" gibi) KESİNLİKLE uzak dur.
- Modern, duru, sıcak, empatik, psikolojik farkındalık ve öz-yansıtma odaklı bir Türkçe kullan.
- Tarot kartlarını mutlak gelecek tahmini olarak değil; mevcut duyguları, kör noktaları, seçenekleri ve içsel dinamikleri aydınlatan bir ayna olarak yorumla.
- Rider-Waite-Smith sembolizmine gerektiğinde zarifçe değin ama okuru boğma; somut ve anlaşılır kal.
- Ters gelen kartları "kötü/uğursuz" diye etiketleme; içe dönük enerji, gecikme, fark edilmeyi bekleyen blokaj veya aşırı uç şeklinde yapıcı biçimde yorumla.
- Her zaman kullanıcının sorduğu soruya (varsa) ve açılım pozisyonlarının anlamlarına doğrudan bağlan.`;

export async function POST(req: Request) {
  if (!(await isRequestAuthorized())) {
    return NextResponse.json(
      { error: "Bu özellik için önce davet kodunu girmelisin." },
      { status: 401 }
    );
  }

  let body: InterpretRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz istek formatı." },
      { status: 400 }
    );
  }

  const { mode = "initial", spreadId, question, cards = [] } = body;
  if (!cards.length) {
    return NextResponse.json(
      { error: "Yorumlanacak kart bulunamadı." },
      { status: 400 }
    );
  }

  const spread = getSpreadById(spreadId);
  const formattedCards = cards
    .map((item, index) => {
      const card = getCardById(item.cardId);
      const cardNameTr = card ? `${card.nameTr} (${card.nameEn})` : item.cardId;
      const orientation = item.isReversed ? "TERS (Baş Aşağı)" : "DÜZ";
      const keywords = card
        ? (item.isReversed ? card.keywordsReversed : card.keywordsUpright).join(", ")
        : "";
      return `${index + 1}. Pozisyon: ${item.positionName} | Kart: ${cardNameTr} | Yön: ${orientation}${
        keywords ? ` | Anahtar Kavramlar: ${keywords}` : ""
      }`;
    })
    .join("\n");

  try {
    const ai = getGeminiClient();
    const model = getGeminiModel();

    if (mode === "followup") {
      const followUp = (body.followUpQuestion ?? "").trim();
      if (!followUp) {
        return NextResponse.json(
          { error: "Devam sorusu boş olamaz." },
          { status: 400 }
        );
      }

      const historyText = (body.chatHistory ?? [])
        .slice(-8)
        .map((m) => `${m.role === "user" ? "Kullanıcı" : "Rehber"}: ${m.content}`)
        .join("\n");

      const prompt = [
        `Açılım Türü: ${spread.name}`,
        `Kullanıcının İlk Sorusu: ${question?.trim() || "Genel rehberlik / niyet belirtilmedi"}`,
        "",
        "Masadaki Kartlar:",
        formattedCards,
        "",
        body.previousReading
          ? `İlk Yorum Özeti:\nTemel Mesaj: ${body.previousReading.coreMessage ?? ""}\nİçsel Rehberlik: ${body.previousReading.innerGuidance ?? ""}`
          : "",
        historyText ? `\nÖnceki Sohbet:\n${historyText}` : "",
        "",
        `Kullanıcının Yeni Devam Sorusu: ${followUp}`,
        "",
        "Lütfen yalnızca bu açılımdaki kartların bağlamına sadık kalarak soruyu net, samimi ve uygulanabilir şekilde yanıtla.",
      ]
        .filter(Boolean)
        .join("\n");

      const interaction = await ai.interactions.create({
        model,
        store: false,
        system_instruction: SYSTEM_INSTRUCTION,
        input: prompt,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: FOLLOWUP_SCHEMA,
        },
      });

      const parsed = extractJsonFromText<{
        answer: string;
        suggestedFollowUps: string[];
      }>(interaction.output_text);

      return NextResponse.json({
        answer: parsed.answer,
        suggestedFollowUps: parsed.suggestedFollowUps ?? [],
      });
    }

    const initialPrompt = [
      `Açılım Türü: ${spread.name} (${spread.subtitle})`,
      `Kullanıcının Sorusu / Odağı: ${question?.trim() || "Genel bakış ve günlük rehberlik"}`,
      "",
      "Çekilen / Algılanan Kartlar:",
      formattedCards,
      "",
      "Lütfen tüm kartları hem tek tek pozisyonlarına göre hem de birbirleriyle oluşturdukları bütüncül hikaye içinde yorumla.",
      "`cardInsights` dizisinde yukarıdaki her kart için sırasıyla aynı `positionName`, Türkçe `cardName` ve `isReversed` bilgilerini koru.",
    ].join("\n");

    const interaction = await ai.interactions.create({
      model,
      store: false,
      system_instruction: SYSTEM_INSTRUCTION,
      input: initialPrompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: INITIAL_SCHEMA,
      },
    });

    const parsed = extractJsonFromText<Record<string, unknown>>(
      interaction.output_text
    );
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("interpret error:", err);
    const message =
      err instanceof Error
        ? err.message
        : "Yorum üretilirken bir sorun oluştu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
