import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_TTL_SECONDS,
  adminConfigured,
  createSession,
  safeEqual,
  verifySession,
} from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Administration non configurée : définissez ADMIN_USERNAME, ADMIN_PASSWORD et ADMIN_SECRET_TOKEN." },
      { status: 503 }
    );
  }
  if (rateLimited(`login:${clientIp(req.headers)}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez dans 15 minutes." }, { status: 429 });
  }
  try {
    const { username, password } = await req.json();
    const okUser = safeEqual(String(username ?? ""), process.env.ADMIN_USERNAME as string);
    const okPass = safeEqual(String(password ?? ""), process.env.ADMIN_PASSWORD as string);
    if (okUser && okPass) {
      const res = NextResponse.json({ success: true });
      res.cookies.set(SESSION_COOKIE, createSession(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: SESSION_TTL_SECONDS,
      });
      return res;
    }
    return NextResponse.json({ error: "Identifiants incorrects" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  return NextResponse.json({ authenticated: verifySession(req.cookies.get(SESSION_COOKIE)?.value) });
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
