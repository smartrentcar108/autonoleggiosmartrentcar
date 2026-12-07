import "server-only";
import { query } from "./db";
import { getSettings } from "./settings";
import { euro, itDate } from "./format";

// Messaggio per il cliente, secondo lo stato attuale della prenotazione.
export async function bookingMessage(id, total) {
  const [b] = await query(
    `select name, phone, car_name, status, lang,
       to_char(start_at,'YYYY-MM-DD HH24:MI') as pickup, to_char(end_at,'YYYY-MM-DD HH24:MI') as dropoff
     from bookings where id = $1`, [id]);
  if (!b || b.status === "nuova") return null;
  const confirmed = b.status === "confermata";
  const amount = Number(String(total).replace(",", "."));
  const last = confirmed
    ? amount > 0 ? euro(amount) : b.lang === "en" ? "to be agreed" : "da concordare"
    : (await getSettings()).phone;
  return {
    name: b.name,
    phone: b.phone,
    lang: b.lang,
    template: confirmed ? "prenotazione_confermata" : "prenotazione_rifiutata",
    params: [b.name, b.car_name, itDate(b.pickup), itDate(b.dropoff), last],
  };
}
