import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { query } from "./db";
import { getLang } from "./lang";

const weekday = { am1: "09:00", am2: "13:00", pm1: "15:30", pm2: "19:30" };
const closed = { am1: "", am2: "", pm1: "", pm2: "" };

export const DEFAULTS = {
  name: "Smart Rent Car",
  tagline: "Autonoleggio",
  owner: "Nunzio Zagami",
  vat: "06225010872",
  phone: "340 908 0722",
  whatsapp: "340 908 0722",
  email: "autonoleggiosmartrentcar@gmail.com",
  address: "Via Cesare Beccaria 77",
  city: "Catania",
  heroTitle: "Noleggia l'auto che ti serve",
  heroText: "La soluzione ideale per i tuoi spostamenti: veicoli moderni, sicuri e sempre disponibili.",
  about: "Autonoleggio a Catania, in Via Cesare Beccaria 77. Parli direttamente con noi, dal preventivo alla riconsegna.",
  conditions: "Per noleggiare servono patente di guida valida, documento d'identità e codice fiscale.",
  taglineEn: "Car rental",
  heroTitleEn: "Rent the car you need",
  heroTextEn: "The ideal way to get around: modern, safe vehicles, always available.",
  aboutEn: "Car rental in Catania, Via Cesare Beccaria 77. You deal directly with us, from the quote to the return.",
  conditionsEn: "To rent a car you need a valid driving licence, an identity document and your tax code.",
  h24: true,
  logoId: null,
  hours: [weekday, weekday, weekday, weekday, weekday, { ...closed, am1: "09:00", am2: "13:00" }, closed],
  closedDates: [],
};

export const getSettings = cache(async () => {
  await connection(); // sempre dati aggiornati, mai pagine congelate in build
  const rows = await query("select value from settings where key = 'site'");
  return { ...DEFAULTS, ...(rows[0]?.value || {}) };
});

// Per il sito pubblico: i testi nella lingua della pagina.
export async function getSite() {
  const [settings, lang] = await Promise.all([getSettings(), getLang()]);
  const s = { ...settings, lang };
  if (lang === "en") for (const k of ["tagline", "heroTitle", "heroText", "about", "conditions"]) s[k] = settings[`${k}En`] || settings[k];
  return { s, lang };
}

export async function saveSettings(patch) {
  const rows = await query("select value from settings where key = 'site'");
  const value = { ...DEFAULTS, ...(rows[0]?.value || {}), ...patch };
  await query(
    "insert into settings (key, value) values ('site', $1::text::jsonb) on conflict (key) do update set value = excluded.value",
    [JSON.stringify(value)]
  );
}

export async function getCars({ all = false } = {}) {
  await connection();
  return query(`select * from cars ${all ? "" : "where active"} order by position, id`);
}
