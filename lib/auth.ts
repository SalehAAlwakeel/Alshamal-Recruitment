import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "admin_session";
const SESSION_SECONDS = 8 * 60 * 60;

/**
 * The session cookie is "<expiry>.<signature>". Only the server can make a
 * valid signature, because the key comes from its private settings. Changing
 * ADMIN_PASSWORD also ends every open session.
 */
function sessionKey(): Buffer | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  const extra =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "";
  return createHash("sha256").update(`${password}\n${extra}`).digest();
}

const sign = (value: string, key: Buffer) =>
  createHmac("sha256", key).update(value).digest("hex");

/** Compares two strings without leaking where they differ. */
export function safeEqual(a: string, b: string): boolean {
  const hash = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(hash(a), hash(b));
}

export async function setAuthCookie() {
  const key = sessionKey();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, `${expires}.${sign(expires, key)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_SECONDS,
    path: "/",
  });
}

export async function removeAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const key = sessionKey();
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!key || !value) return false;

  const [expires, signature] = value.split(".");
  if (!expires || !signature) return false;
  return (
    safeEqual(signature, sign(expires, key)) && Number(expires) > Date.now()
  );
}

export async function requireAuth() {
  if (!(await isAuthenticated())) redirect("/admin");
}
