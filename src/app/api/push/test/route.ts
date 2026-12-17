import { NextResponse } from "next/server";
import webpush from "web-push";
import { getDailyCardForDate } from "@/data/tarot-deck";
import { isRequestAuthorized } from "@/lib/access-guard";
import { isVapidConfigured } from "@/lib/push-store";

export async function POST(req: Request) {
  if (!(await isRequestAuthorized())) {
    return NextResponse.json({ error: "Yetkisiz istek." }, { status: 401 });
  }

  if (!isVapidConfigured()) {
    return NextResponse.json(
      { error: "VAPID anahtarları tanımlanmamış." },
      { status: 503 }
    );
  }

  try {
    const { subscription } = (await req.json()) as {
      subscription?: webpush.PushSubscription;
    };
    if (!subscription?.endpoint) {
      return NextResponse.json(
        { error: "Abonelik bilgisi eksik." },
        { status: 400 }
      );
    }

    webpush.setVapidDetails(
      process.env.VAPID_SUBJECT || "mailto:tarot@example.com",
      process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!
    );

    const today = new Date().toISOString().slice(0, 10);
    const { card, isReversed } = getDailyCardForDate(today, true);

    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: `Günün Kartı: ${card.nameTr}${isReversed ? " (Ters)" : ""}`,
        body: isReversed
          ? card.dailyMessageReversed
          : card.dailyMessageUpright,
        url: "/gunun-karti",
      })
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("push test error:", err);
    return NextResponse.json(
      { error: "Test bildirimi gönderilemedi." },
      { status: 500 }
    );
  }
}
