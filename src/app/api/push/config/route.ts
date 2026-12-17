import { NextResponse } from "next/server";
import { isPushStoreConfigured, isVapidConfigured } from "@/lib/push-store";

export async function GET() {
  const vapidReady = isVapidConfigured();
  const storeReady = isPushStoreConfigured();

  return NextResponse.json({
    vapidPublicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || null,
    backgroundPushReady: vapidReady && storeReady,
    vapidReady,
    storeReady,
  });
}
