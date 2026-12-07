import "server-only";
import fs from "node:fs";
import path from "node:path";

// In produzione: Supabase (DATABASE_URL). In locale, senza DATABASE_URL: Postgres incorporato (PGlite).
async function connect() {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { default: postgres } = await import("postgres");
    const sql = postgres(url, { prepare: false, max: 3, idle_timeout: 20, ssl: "require" });
    // Colonne aggiunte dopo la prima pubblicazione (le stesse di supabase/schema.sql).
    await sql`alter table cars add column if not exists description_en text not null default ''`;
    await sql`alter table bookings add column if not exists lang text not null default 'it'`;
    await sql`alter table bookings add column if not exists total numeric(8,2)`;
    await sql`create table if not exists push_subscriptions (endpoint text primary key, data jsonb not null)`;
    await sql`alter table push_subscriptions enable row level security`;
    return (text, params = []) => sql.unsafe(text, params);
  }
  if (process.env.VERCEL) throw new Error("Manca DATABASE_URL: collega Supabase nelle impostazioni di Vercel.");
  const { PGlite } = await import("@electric-sql/pglite");
  const dir = path.join(process.cwd(), ".data");
  fs.mkdirSync(dir, { recursive: true });
  const db = new PGlite(path.join(dir, "pg"));
  await db.exec(fs.readFileSync(path.join(process.cwd(), "supabase", "schema.sql"), "utf8"));
  return async (text, params = []) => (await db.query(text, params)).rows;
}

export async function query(text, params) {
  globalThis.__db ??= connect().catch((e) => { globalThis.__db = undefined; throw e; });
  return (await globalThis.__db)(text, params);
}
