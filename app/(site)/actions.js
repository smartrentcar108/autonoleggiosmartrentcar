"use server";
import { query } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { dayRanges, itDate, nowRome, waLink } from "@/lib/format";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const isTime = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

export async function book(_prev, form) {
  const v = Object.fromEntries(
    ["car", "from", "fromTime", "to", "toTime", "name", "phone", "email", "notes"].map((k) => [k, clean(form.get(k), k === "notes" ? 600 : 120)])
  );
  const fail = (error) => ({ error, values: v, n: Date.now() });
  if (form.get("website")) return fail("Richiesta non valida."); // campo trappola antispam
  if (!isDate(v.from) || !isDate(v.to) || !isTime(v.fromTime) || !isTime(v.toTime)) return fail("Inserisci date e orari di ritiro e riconsegna.");
  const start = `${v.from} ${v.fromTime}`;
  const end = `${v.to} ${v.toTime}`;
  if (start < nowRome()) return fail("Il ritiro è già passato: scegli una data futura.");
  if (end <= start) return fail("La riconsegna deve essere dopo il ritiro.");
  const settings = await getSettings();
  for (const [label, date, time] of [["ritiro", v.from, v.fromTime], ["riconsegna", v.to, v.toTime]]) {
    const ranges = dayRanges(settings, date);
    if (!ranges.length) return fail(`Il ${itDate(date)} siamo chiusi: cambia il giorno di ${label}.`);
    if (!ranges.some(([a, b]) => time >= a && time <= b))
      return fail(`Orario di ${label} fuori apertura. Il ${itDate(date)} siamo aperti ${ranges.map((r) => r.join("–")).join(" e ")}.`);
  }
  if (v.name.length < 3) return fail("Scrivi nome e cognome.");
  if (v.phone.replace(/\D/g, "").length < 8) return fail("Scrivi un numero di telefono valido.");
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return fail("L'email non sembra corretta.");
  if (!form.get("privacy")) return fail("Per inviare la richiesta accetta l'informativa privacy.");

  const carId = /^\d{1,9}$/.test(v.car) ? Number(v.car) : 0;
  const [car] = await query("select id, name from cars where id = $1 and active", [carId]);
  if (!car) return fail("Scegli un'auto.");
  const busy = await query(
    "select 1 from bookings where car_id = $1 and status = 'confermata' and start_at < $3::text::timestamp and end_at > $2::text::timestamp limit 1",
    [car.id, start, end]
  );
  if (busy.length) return fail("Quest'auto è già prenotata in quelle date. Scegline un'altra o cambia giorni.");
  const [{ n }] = await query("select count(*)::int as n from bookings where phone = $1 and created_at > now() - interval '1 hour'", [v.phone]);
  const [{ total }] = await query("select count(*)::int as total from bookings where created_at > now() - interval '1 hour'");
  if (n >= 3 || total >= 40) return fail("Abbiamo già ricevuto diverse richieste. Chiamaci o scrivici su WhatsApp.");

  await query(
    "insert into bookings (car_id, car_name, start_at, end_at, name, phone, email, notes) values ($1,$2,$3::text::timestamp,$4::text::timestamp,$5,$6,$7,$8)",
    [car.id, car.name, start, end, v.name, v.phone, v.email, v.notes]
  );
  const message = `Ciao, sono ${v.name}. Ho richiesto ${car.name} dal ${itDate(start)} al ${itDate(end)}.`;
  return { done: true, car: car.name, start: itDate(start), end: itDate(end), whatsapp: waLink(settings.whatsapp, message) };
}
