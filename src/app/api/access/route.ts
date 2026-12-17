import { NextResponse } from "next/server";
import {
  ACCESS_COOKIE_NAME,
  isAccessCodeEnabled,
  isRequestAuthorized,
  signAccessToken,
  verifyAccessCodeInput,
} from "@/lib/access-guard";

export async function GET() {
  const required = isAccessCodeEnabled();
  const authorized = await isRequestAuthorized();
  return NextResponse.json({ required, authorized });
}

export async function POST(req: Request) {
  if (!isAccessCodeEnabled()) {
    return NextResponse.json({ required: false, authorized: true });
  }

  let body: { code?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz istek gövdesi." },
      { status: 400 }
    );
  }

  const code = (body.code ?? "").trim();
  if (!verifyAccessCodeInput(code)) {
    return NextResponse.json(
      { error: "Davet kodu hatalı. Lütfen kontrol edip tekrar dene." },
      { status: 401 }
    );
  }

  const expected = process.env.ACCESS_CODE!.trim();
  const token = signAccessToken(expected);
  const res = NextResponse.json({ required: true, authorized: true });
  res.cookies.set(ACCESS_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 90,
  });
  return res;
}
