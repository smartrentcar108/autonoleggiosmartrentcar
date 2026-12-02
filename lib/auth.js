import "server-only";
import crypto from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "./db";

const COOKIE = "src_admin";
const HOURS = 12;

function secret() {
  const s = process.env.SESSION_SECRET;
  const p = process.env.ADMIN_PASSWORD;
  if (!s || s.length < 32 || !p) throw new Error("Imposta ADMIN_PASSWORD e SESSION_SECRET (almeno 32 caratteri).");
  return s + "|" + p; // cambiando password, le sessioni aperte scadono
}
const sign = (v) => crypto.createHmac("sha256", secret()).update(v).digest("base64url");
const same = (a, b) => {
  const x = crypto.createHash("sha256").update(a).digest();
  const y = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(x, y);
};

export async function isAdmin() {
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  return Boolean(sig) && same(sig, sign(exp)) && Number(exp) > Date.now();
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function login(password) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || "locale";
  await query("delete from login_attempts where at < now() - interval '15 minutes'");
  secret();
  // Il tentativo si registra prima del controllo: richieste in parallelo non aggirano il limite.
  await query("insert into login_attempts (ip) values ($1)", [ip]);
  const [{ n }] = await query("select count(*)::int as n from login_attempts where ip = $1", [ip]);
  if (n > 8) return "Troppi tentativi. Riprova tra 15 minuti.";
  if (!same(String(password), process.env.ADMIN_PASSWORD)) return "Password errata.";
  await query("delete from login_attempts where ip = $1", [ip]);
  const exp = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: HOURS * 3600,
    secure: h.get("x-forwarded-proto") === "https",
  });
  return null;
}

export async function logout() {
  (await cookies()).delete(COOKIE);
}
