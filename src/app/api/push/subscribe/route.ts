import { NextResponse } from "next/server";
import { isRequestAuthorized } from "@/lib/access-guard";
import {
  deletePushSubscription,
  isPushStoreConfigured,
  isVapidConfigured,
  savePushSubscription,
} from "@/lib/push-store";

interface SubscribeBody {
  subscription?: {
    endpoint?: string;
    keys?: {
      p256dh?: string;
      auth?: string;
    };
  };
  time?: string;
  tzOffsetMinutes?: number;
}

export async function POST(req: Request) {
  if (!(await isRequestAuthorized())) {
    return NextResponse.json({ error: "Yetkisiz istek." }, { status: 401 });
  }

  if (!isVapidConfigured() || !isPushStoreConfigured()) {
    return NextResponse.json(
      {
        error:
          "Sunucu taraflı arka plan Web Push henüz yapılandırılmamış (VAPID/Redis eksik).",
        fallbackOnly: true,
      },
      { status: 503 }
    );
  }

  let body: SubscribeBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz JSON." }, { status: 400 });
  }

  const endpoint = body.subscription?.endpoint;
  const p256dh = body.subscription?.keys?.p256dh;
  const auth = body.subscription?.keys?.auth;
  if (!endpoint || !p256dh || !auth) {
    return NextResponse.json(
      { error: "Geçersiz Web Push abonelik bilgisi." },
      { status: 400 }
    );
  }

  const [hourStr, minStr] = (body.time ?? "09:00").split(":");
  const hour = Math.min(23, Math.max(0, Number(hourStr) || 9));
  const minute = Math.min(59, Math.max(0, Number(minStr) || 0));

  await savePushSubscription({
    endpoint,
    keys: { p256dh, auth },
    hour,
    minute,
    tzOffsetMinutes: Number(body.tzOffsetMinutes) || -180,
    updatedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isRequestAuthorized())) {
    return NextResponse.json({ error: "Yetkisiz istek." }, { status: 401 });
  }

  if (!isPushStoreConfigured()) {
    return NextResponse.json({ ok: true });
  }

  try {
    const body = (await req.json()) as { endpoint?: string };
    if (body.endpoint) {
      await deletePushSubscription(body.endpoint);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
