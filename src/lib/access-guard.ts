import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ACCESS_COOKIE_NAME = "tarot_access";

function getAccessCode(): string {
  return (process.env.ACCESS_CODE ?? "").trim();
}

export function isAccessCodeEnabled(): boolean {
  return getAccessCode().length > 0;
}

export function signAccessToken(code: string): string {
  return crypto
    .createHmac("sha256", code)
    .update("ay-gunes-tarot-access-v1")
    .digest("hex");
}

export function verifyAccessCodeInput(candidate: string): boolean {
  const expected = getAccessCode();
  if (!expected) return true;
  const a = Buffer.from(candidate.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function isRequestAuthorized(): Promise<boolean> {
  const expected = getAccessCode();
  if (!expected) return true;

  const store = await cookies();
  const token = store.get(ACCESS_COOKIE_NAME)?.value ?? "";
  if (!token) return false;

  const expectedToken = signAccessToken(expected);
  const a = Buffer.from(token);
  const b = Buffer.from(expectedToken);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
