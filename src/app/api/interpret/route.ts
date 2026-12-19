import { NextResponse } from "next/server";
import { getSpreadById } from "@/data/spreads";
import { DeckType, getAnyCardById, inferDeckFromCardId } from "@/data/decks";
import { isRequestAuthorized } from "@/lib/access-guard";
import { runGeminiStructuredJson } from "@/lib/gemini";

export const maxDuration = 60;

interface CardPayload {
  cardId: string;
  isReversed: boolean;
  positionName: string;
}

interface InterpretRequest {
  mode: "initial" | "followup";
  deckType?: DeckType;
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
      description: "Açılıma özel kısa, sade Türkçe başlık.",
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
        "Kullanıcının günlük hayatında veya ilişkisinde uygulayabileceği yapıcı, güçlendirici içsel rehberlik (2-3 cümle).",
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

const TAROT_SYSTEM_INSTRUCTION = `Sen Ay & Güneş Tarot uygulamasının rehber yorumcususun.
Tarzın:
- Ağdalı, eski, kehanetçi veya korkutucu mistik klişelerden ("büyük kısmet kapında", "kara bulutlar çöküyor", "kaderin ağları" gibi) KESİNLİKLE uzak dur.
- Modern, duru, sıcak, empatik, psikolojik farkındalık ve öz-yansıtma odaklı bir Türkçe kullan.
- Tarot kartlarını mutlak gelecek tahmini olarak değil; mevcut duyguları, kör noktaları, seçenekleri ve içsel dinamikleri aydınlatan bir ayna olarak yorumla.
- Rider-Waite-Smith sembolizmine gerektiğinde zarifçe değin ama okuru boğma; somut ve anlaşılır kal.
- Ters gelen kartları "kötü/uğursuz" diye etiketleme; içe dönük enerji, gecikme, fark edilmeyi bekleyen blokaj veya aşırı uç şeklinde yapıcı biçimde yorumla.
- Her zaman kullanıcının sorduğu soruya (varsa) ve açılım pozisyonlarının anlamlarına doğrudan bağlan.`;

const KATINA_SYSTEM_INSTRUCTION = `Sen Ay & Güneş uygulamasının Katina Aşk Destesi rehber yorumcususun.
Katina uzmanlığın:
- Katina destesi özellikle aşk, tutku, iletişim, güven, mesafe, dönüş ihtimali ve ilişki dinamiklerine odaklanır.
- Element ruhlarını (Yakut/Ateş: tutku ve irade, Zümrüt/Su: derin duygu ve şifa, Elmas/Hava: zihin ve iletişim, Abanoz/Toprak: sabır, güven ve sorumluluk) ilişkideki enerjiler, kişilik özellikleri veya üçüncü kişi etkileri olarak doğal biçimde açıkla.
- Büyücü ruhları (Attart = şans ve koruyucu enerji; Valide = dış etken, kıskançlık veya sınır koruma ihtiyacı) ve desenli sembol kartları (Yüzük, Mektup, Tilki, Yatağan, Güneş, Çapa, Deve vb.) arasındaki kombinasyonları anlamlı bir ilişki hikayesi içinde birleştir.
Tarzın:
- Ağdalı fal klişelerinden veya korku salan kesin kehanetlerden ("kesin döner", "büyü yapılmış", "kesin aldatıyor") KESİNLİKLE kaçın.
- Modern, sıcak, dürüst, empatik ve öz-değer koruyucu bir Türkçe kullan; kullanıcının kendi duygularını ve sınırlarını güçlendir.
- Ters gelen kartları felaket gibi değil; yumuşayan gerilim, gecikme, içe çekilme veya fark edilmeyi bekleyen ilişki dinamiği olarak yapıcı biçimde yorumla.`;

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

  const deckType: DeckType =
    body.deckType ?? inferDeckFromCardId(cards[0]?.cardId);
  const systemInstruction =
    deckType === "katina" ? KATINA_SYSTEM_INSTRUCTION : TAROT_SYSTEM_INSTRUCTION;

  const spread = getSpreadById(spreadId);
  const formattedCards = cards
    .map((item, index) => {
      const card = getAnyCardById(item.cardId);
      const cardLabel = card
        ? deckType === "katina"
          ? `${card.nameTr}${card.categoryLabel ? ` [${card.categoryLabel}]` : ""}`
          : `${card.nameTr} (${card.nameEn})`
        : item.cardId;
      const orientation = item.isReversed ? "TERS (Baş Aşağı)" : "DÜZ";
      const keywords = card
        ? (item.isReversed ? card.keywordsReversed : card.keywordsUpright).join(", ")
        : "";
      return `${index + 1}. Pozisyon: ${item.positionName} | Kart: ${cardLabel} | Yön: ${orientation}${
        keywords ? ` | Anahtar Kavramlar: ${keywords}` : ""
      }`;
    })
    .join("\n");

  try {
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
        `Deste: ${deckType === "katina" ? "Katina Aşk Destesi" : "Rider-Waite-Smith Tarot"}`,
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

      const parsed = await runGeminiStructuredJson<{
        answer: string;
        suggestedFollowUps: string[];
      }>({
        parts: [{ type: "text", text: prompt }],
        systemInstruction,
        schema: FOLLOWUP_SCHEMA,
      });

      return NextResponse.json({
        answer: parsed.answer,
        suggestedFollowUps: parsed.suggestedFollowUps ?? [],
      });
    }

    const initialPrompt = [
      `Deste: ${deckType === "katina" ? "Katina Aşk Destesi" : "Rider-Waite-Smith Tarot"}`,
      `Açılım Türü: ${spread.name} (${spread.subtitle})`,
      `Kullanıcının Sorusu / Odağı: ${question?.trim() || "Genel bakış ve ilişki rehberliği"}`,
      "",
      "Çekilen / Algılanan Kartlar:",
      formattedCards,
      "",
      "Lütfen tüm kartları hem tek tek pozisyonlarına göre hem de birbirleriyle oluşturdukları bütüncül hikaye içinde yorumla.",
      "`cardInsights` dizisinde yukarıdaki her kart için sırasıyla aynı `positionName`, Türkçe `cardName` ve `isReversed` bilgilerini koru.",
    ].join("\n");

    const parsed = await runGeminiStructuredJson<Record<string, unknown>>({
      parts: [{ type: "text", text: initialPrompt }],
      systemInstruction,
      schema: INITIAL_SCHEMA,
    });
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
