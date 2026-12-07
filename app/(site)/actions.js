"use server";
import { after } from "next/server";
import { query } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { dayRanges, itDate, nowRome, waLink } from "@/lib/format";
import { pick } from "@/lib/i18n";
import { sendWhatsApp } from "@/lib/whatsapp";
import { notifyOwner } from "@/lib/push";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const isTime = (s) => /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

export async function book(_prev, form) {
  const v = Object.fromEntries(
    ["car", "from", "fromTime", "to", "toTime", "name", "phone", "email", "notes"].map((k) => [k, clean(form.get(k), k === "notes" ? 600 : 120)])
  );
  const lang = form.get("lang") === "en" ? "en" : "it";
  const t = pick(lang);
  const fail = (error) => ({ error, values: v, n: Date.now() });
  if (form.get("website")) return fail(t("Richiesta non valida.", "Invalid request.")); // campo trappola antispam
  if (!isDate(v.from) || !isDate(v.to) || !isTime(v.fromTime) || !isTime(v.toTime)) return fail(t("Inserisci date e orari di ritiro e riconsegna.", "Enter pick-up and return dates and times."));
  const start = `${v.from} ${v.fromTime}`;
  const end = `${v.to} ${v.toTime}`;
  if (start < nowRome()) return fail(t("Il ritiro è già passato: scegli una data futura.", "The pick-up time has passed: choose a future date."));
  if (end <= start) return fail(t("La riconsegna deve essere dopo il ritiro.", "The return must be after the pick-up."));
  const settings = await getSettings();
  for (const [label, date, time] of [[t("ritiro", "pick-up"), v.from, v.fromTime], [t("riconsegna", "return"), v.to, v.toTime]]) {
    const ranges = dayRanges(settings, date);
    if (!ranges.length) return fail(t(`Il ${itDate(date)} siamo chiusi: cambia il giorno di ${label}.`, `We are closed on ${itDate(date)}: change the ${label} day.`));
    if (!ranges.some(([a, b]) => time >= a && time <= b))
      return fail(t(`Orario di ${label} fuori apertura. Il ${itDate(date)} siamo aperti ${ranges.map((r) => r.join("–")).join(" e ")}.`, `The ${label} time is outside opening hours. On ${itDate(date)} we are open ${ranges.map((r) => r.join("–")).join(" and ")}.`));
  }
  if (v.name.length < 3) return fail(t("Scrivi nome e cognome.", "Enter your full name."));
  if (v.phone.replace(/\D/g, "").length < 8) return fail(t("Scrivi un numero di telefono valido.", "Enter a valid phone number."));
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return fail(t("L'email non sembra corretta.", "The email address does not look right."));
  if (!form.get("privacy")) return fail(t("Per inviare la richiesta accetta l'informativa privacy.", "Please accept the privacy notice to send your request."));

  const carId = /^\d{1,9}$/.test(v.car) ? Number(v.car) : 0;
  const [car] = await query("select id, name from cars where id = $1 and active", [carId]);
  if (!car) return fail(t("Scegli un'auto.", "Choose a car."));
  const busy = await query(
    "select 1 from bookings where car_id = $1 and status = 'confermata' and start_at < $3::text::timestamp and end_at > $2::text::timestamp limit 1",
    [car.id, start, end]
  );
  if (busy.length) return fail(t("Quest'auto è già prenotata in quelle date. Scegline un'altra o cambia giorni.", "This car is already booked on those dates. Choose another one or change dates."));
  const [{ n }] = await query("select count(*)::int as n from bookings where phone = $1 and created_at > now() - interval '1 hour'", [v.phone]);
  const [{ total }] = await query("select count(*)::int as total from bookings where created_at > now() - interval '1 hour'");
  if (n >= 3 || total >= 40) return fail(t("Abbiamo già ricevuto diverse richieste. Chiamaci o scrivici su WhatsApp.", "We have already received several requests. Please call us or message us on WhatsApp."));

  await query(
    "insert into bookings (car_id, car_name, start_at, end_at, name, phone, email, notes, lang) values ($1,$2,$3::text::timestamp,$4::text::timestamp,$5,$6,$7,$8,$9)",
    [car.id, car.name, start, end, v.name, v.phone, v.email, v.notes, lang]
  );
  // Avvisi al titolare, dopo la risposta: il cliente non li aspetta.
  after(() => Promise.all([
    notifyOwner({ title: "Nuova prenotazione", body: `${v.name}: ${car.name}, dal ${itDate(start)} al ${itDate(end)}` }),
    sendWhatsApp(process.env.OWNER_WHATSAPP || settings.whatsapp, "nuova_richiesta", "it", [v.name, car.name, itDate(start), itDate(end), v.phone]),
  ]));
  const message = t(`Ciao, sono ${v.name}. Ho richiesto ${car.name} dal ${itDate(start)} al ${itDate(end)}.`, `Hello, I am ${v.name}. I have requested ${car.name} from ${itDate(start)} to ${itDate(end)}.`);
  return { done: true, car: car.name, start: itDate(start), end: itDate(end), whatsapp: waLink(settings.whatsapp, message) };
}
