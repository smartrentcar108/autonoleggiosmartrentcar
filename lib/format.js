export const DAYS = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];

export const DAYS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const todayRome = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());

export function nowRome() {
  const t = new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  return `${todayRome()} ${t}`;
}

// "2026-12-02 09:30" -> "02/12/2026 09:30"
export function itDate(s) {
  if (!s) return "";
  const [d, t] = s.split(/[ T]/);
  const [y, m, day] = d.split("-");
  if (!day) return s;
  return `${day}/${m}/${y}${t ? " " + t.slice(0, 5) : ""}`;
}

export function waNumber(phone) {
  let n = String(phone || "").replace(/\D/g, "");
  const international = String(phone || "").trim().startsWith("+") || n.startsWith("00");
  if (n.startsWith("00")) n = n.slice(2);
  if (!international && n.length <= 10) n = "39" + n;
  return n;
}
export const waLink = (phone, text) => `https://wa.me/${waNumber(phone)}${text ? "?text=" + encodeURIComponent(text) : ""}`;
export const telLink = (phone) => `tel:+${waNumber(phone)}`;
export const euro = (v) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(Number(v));
export const dayIndex = (date) => (new Date(date + "T12:00:00Z").getUTCDay() + 6) % 7; // 0 = lunedì

export function dayRanges(settings, date) {
  if (settings.closedDates.includes(date)) return [];
  if (settings.h24) return [["00:00", "23:59"]];
  const d = settings.hours[dayIndex(date)];
  return [[d.am1, d.am2], [d.pm1, d.pm2]].filter(([a, b]) => a && b);
}

export function hoursLabel(day, lang) {
  const r = [[day.am1, day.am2], [day.pm1, day.pm2]].filter(([a, b]) => a && b);
  return r.length ? r.map(([a, b]) => `${a}–${b}`).join(", ") : lang === "en" ? "Closed" : "Chiuso";
}
