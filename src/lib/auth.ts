import crypto from "crypto";

export const SESSION_COOKIE = "tessy_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 heures

function secret(): string | null {
  const s = process.env.ADMIN_SECRET_TOKEN;
  return s && s.length >= 24 ? s : null;
}

/** Faux si les variables d'environnement admin ne sont pas définies : l'admin reste fermé. */
export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && secret());
}

export function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret() as string).update(payload).digest("hex");
}

export function createSession(): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  return `${exp}.${sign(String(exp))}`;
}

export function verifySession(token?: string): boolean {
  if (!token || !secret()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, sign(exp));
}
