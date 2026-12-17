import crypto from "node:crypto";

export interface PushSubscriptionRecord {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  hour: number;
  minute: number;
  tzOffsetMinutes: number;
  updatedAt: string;
}

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const HASH_KEY = "ay_gunes_push_subs_v1";

export function isPushStoreConfigured(): boolean {
  return Boolean(REDIS_URL && REDIS_TOKEN);
}

export function isVapidConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY
  );
}

function hashEndpoint(endpoint: string): string {
  return crypto.createHash("sha256").update(endpoint).digest("hex");
}

async function redisCommand(command: (string | number)[]): Promise<unknown> {
  if (!REDIS_URL || !REDIS_TOKEN) {
    throw new Error("Upstash Redis yapılandırılmamış.");
  }
  const res = await fetch(REDIS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Redis hatası (${res.status}): ${text}`);
  }
  const data = (await res.json()) as { result: unknown };
  return data.result;
}

export async function savePushSubscription(
  record: PushSubscriptionRecord
): Promise<void> {
  const field = hashEndpoint(record.endpoint);
  await redisCommand(["HSET", HASH_KEY, field, JSON.stringify(record)]);
}

export async function deletePushSubscription(endpoint: string): Promise<void> {
  const field = hashEndpoint(endpoint);
  await redisCommand(["HDEL", HASH_KEY, field]);
}

export async function listPushSubscriptions(): Promise<PushSubscriptionRecord[]> {
  const raw = await redisCommand(["HVALS", HASH_KEY]);
  if (!Array.isArray(raw)) return [];
  const items: PushSubscriptionRecord[] = [];
  for (const entry of raw) {
    if (typeof entry === "string") {
      try {
        items.push(JSON.parse(entry) as PushSubscriptionRecord);
      } catch {
        // Ignore malformed entry
      }
    }
  }
  return items;
}
