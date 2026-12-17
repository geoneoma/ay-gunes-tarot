import { NextResponse } from "next/server";
import webpush from "web-push";
import { getDailyCardForDate } from "@/data/tarot-deck";
import {
  deletePushSubscription,
  isPushStoreConfigured,
  isVapidConfigured,
  listPushSubscriptions,
} from "@/lib/push-store";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const authHeader = req.headers.get("authorization");
    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  if (!isVapidConfigured() || !isPushStoreConfigured()) {
    return NextResponse.json({
      skipped: true,
      reason: "VAPID or Upstash Redis not configured",
    });
  }

  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || "mailto:tarot@example.com",
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!
  );

  const subscriptions = await listPushSubscriptions();
  const today = new Date().toISOString().slice(0, 10);
  const { card, isReversed } = getDailyCardForDate(today, true);

  const payload = JSON.stringify({
    title: `Ay & Güneş • Günün Kartı: ${card.nameTr}${isReversed ? " (Ters)" : ""}`,
    body: isReversed ? card.dailyMessageReversed : card.dailyMessageUpright,
    url: "/gunun-karti",
  });

  let sent = 0;
  let removed = 0;

  for (const sub of subscriptions) {
    try {
      await webpush.sendNotification(
        {
          endpoint: sub.endpoint,
          keys: sub.keys,
        },
        payload
      );
      sent++;
    } catch (err: unknown) {
      const statusCode = (err as { statusCode?: number })?.statusCode;
      if (statusCode === 404 || statusCode === 410) {
        await deletePushSubscription(sub.endpoint);
        removed++;
      }
    }
  }

  return NextResponse.json({ ok: true, total: subscriptions.length, sent, removed });
}
