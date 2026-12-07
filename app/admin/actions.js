"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { query } from "@/lib/db";
import { login, logout, requireAdmin } from "@/lib/auth";
import { getSettings, saveSettings, DEFAULTS } from "@/lib/settings";
import { saveImage } from "@/lib/media";
import { COMPANY, FIELDS, fill, placeholders } from "@/lib/contract-fields";
import { itDate, todayRome } from "@/lib/format";
import { bookingMessage } from "@/lib/booking-message";
import { sendWhatsApp } from "@/lib/whatsapp";
import { notifyOwner } from "@/lib/push";

const text = (f, k, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const idOf = (f) => Number(f.get("id")) || 0;
const done = (path) => { revalidatePath("/", "layout"); redirect(path); };

export async function signIn(_prev, form) {
  const error = await login(form.get("password") ?? "");
  if (error) return { error };
  redirect("/admin");
}
export async function signOut() {
  await logout();
  redirect("/admin/login");
}

// Invia il messaggio al cliente e torna al pannello con l'esito.
async function notifyCustomer(id) {
  const m = await bookingMessage(id);
  const sent = m && (await sendWhatsApp(m.phone, m.template, m.lang, m.params));
  done(`/admin?wa=${sent ? "inviato" : "manuale"}&id=${id}`);
}

export async function setBookingStatus(form) {
  await requireAdmin();
  const status = text(form, "status");
  const id = idOf(form);
  if (status === "elimina") {
    await query("delete from bookings where id = $1", [id]);
  } else if (status === "confermata") {
    const clash = await query(
      `select 1 from bookings a join bookings b on b.car_id = a.car_id and b.id <> a.id
       where a.id = $1 and b.status = 'confermata' and b.start_at < a.end_at and b.end_at > a.start_at limit 1`, [id]);
    if (clash.length) done("/admin?errore=occupata");
    // "returning": un doppio clic non manda due messaggi
    const total = Number(text(form, "total", 12).replace(",", "."));
    const changed = await query("update bookings set status = 'confermata', total = $2 where id = $1 and status <> 'confermata' returning id",
      [id, total > 0 && total < 100000 ? total : null]);
    if (changed.length) await notifyCustomer(id);
  } else if (status === "rifiuta") {
    const changed = await query("update bookings set status = 'annullata' where id = $1 and status = 'nuova' returning id", [id]);
    if (changed.length) await notifyCustomer(id);
  } else if (status === "annullata") {
    await query("update bookings set status = 'annullata' where id = $1", [id]);
  }
  done("/admin");
}

export async function saveCar(form) {
  await requireAdmin();
  const id = idOf(form);
  const price = Number(text(form, "price_per_day").replace(",", "."));
  const values = [
    text(form, "name") || "Auto senza nome", text(form, "category"), parseInt(text(form, "seats"), 10) || null,
    text(form, "transmission"), text(form, "fuel"), text(form, "plate", 20).toUpperCase(),
    price > 0 && price < 100000 ? price : null, text(form, "description", 500),
    Boolean(form.get("active")), parseInt(text(form, "position"), 10) || 0, text(form, "description_en", 500),
  ];
  const image = await saveImage(form.get("image"));
  let carId = id;
  if (id) {
    await query(`update cars set name=$1, category=$2, seats=$3, transmission=$4, fuel=$5, plate=$6, price_per_day=$7,
      description=$8, active=$9, position=$10, description_en=$11 where id=$12`, [...values, id]);
  } else {
    [{ id: carId }] = await query(`insert into cars (name,category,seats,transmission,fuel,plate,price_per_day,description,active,position,description_en)
      values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`, values);
  }
  if (image) {
    const [old] = await query("select image_id from cars where id = $1", [carId]);
    await query("update cars set image_id = $2 where id = $1", [carId, image]);
    if (old?.image_id) await query("delete from media where id = $1", [old.image_id]);
  }
  done("/admin/auto?salvato=1");
}
export async function deleteCar(form) {
  await requireAdmin();
  const [car] = await query("delete from cars where id = $1 returning image_id", [idOf(form)]);
  if (car?.image_id) await query("delete from media where id = $1", [car.image_id]);
  done("/admin/auto");
}

export async function saveHours(form) {
  await requireAdmin();
  const time = (k) => (/^\d{2}:\d{2}$/.test(text(form, k)) ? text(form, k) : "");
  const hours = Array.from({ length: 7 }, (_, i) => ({ am1: time(`am1_${i}`), am2: time(`am2_${i}`), pm1: time(`pm1_${i}`), pm2: time(`pm2_${i}`) }));
  // accetta 25/12/2026 oppure 2026-12-25, una data per riga
  const closedDates = [...new Set(text(form, "closed", 4000).split(/[\n,;]+/).map((s) => {
    const it = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s.trim());
    if (it) return `${it[3]}-${it[2].padStart(2, "0")}-${it[1].padStart(2, "0")}`;
    return /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : null;
  }).filter(Boolean))].sort();
  await saveSettings({ hours, closedDates, h24: Boolean(form.get("h24")) });
  done("/admin/orari?salvato=1");
}

export async function saveSite(form) {
  await requireAdmin();
  const patch = {};
  for (const k of ["name", "tagline", "owner", "vat", "phone", "whatsapp", "email", "address", "city", "heroTitle", "heroText", "about", "conditions", "taglineEn", "heroTitleEn", "heroTextEn", "aboutEn", "conditionsEn"])
    patch[k] = text(form, k, 600);
  if (!patch.name) patch.name = DEFAULTS.name;
  const current = await getSettings();
  const logo = await saveImage(form.get("logo"));
  if (logo || form.get("removeLogo")) {
    patch.logoId = logo;
    if (current.logoId) await query("delete from media where id = $1", [current.logoId]);
  }
  await saveSettings(patch);
  done("/admin/sito?salvato=1");
}

export async function saveTemplate(form) {
  await requireAdmin();
  const values = [text(form, "name") || "Modello senza nome", text(form, "body", 40000)];
  if (idOf(form)) await query("update contract_templates set name=$1, body=$2 where id=$3", [...values, idOf(form)]);
  else await query("insert into contract_templates (name, body) values ($1,$2)", values);
  done("/admin/contratti/modelli?salvato=1");
}
export async function deleteTemplate(form) {
  await requireAdmin();
  await query("delete from contract_templates where id = $1", [idOf(form)]);
  done("/admin/contratti/modelli");
}

export async function createContract(form) {
  await requireAdmin();
  const [template] = await query("select name, body from contract_templates where id = $1", [Number(form.get("template")) || 0]);
  if (!template) done("/admin/contratti");
  const s = await getSettings();
  const values = {};
  for (const key of placeholders(template.body)) if (!COMPANY.includes(key)) values[key] = text(form, `f_${key}`, 2000);
  values.cliente_nome = text(form, "f_cliente_nome");
  const date = /^\d{4}-\d{2}-\d{2}$/.test(text(form, "f_data_contratto")) ? text(form, "f_data_contratto") : todayRome();
  const shown = { ...values, data_contratto: date, azienda_nome: `${s.name} di ${s.owner}`, azienda_piva: s.vat, azienda_indirizzo: [s.address, s.city].filter(Boolean).join(", ") };
  for (const key of Object.keys(shown)) if (["date", "datetime-local"].includes(FIELDS[key]?.[1])) shown[key] = itDate(shown[key]);
  const [{ id }] = await query(
    "insert into contracts (title, customer_name, contract_date, fields, body) values ($1,$2,$3::text::date,$4::text::jsonb,$5) returning id",
    [template.name, values.cliente_nome || "Senza nome", date, JSON.stringify(values), fill(template.body, shown)]
  );
  done(`/admin/contratti/${id}`);
}
export async function updateContract(form) {
  await requireAdmin();
  await query("update contracts set body = $2 where id = $1", [idOf(form), text(form, "body", 40000)]);
  done(`/admin/contratti/${idOf(form)}`);
}
export async function deleteContract(form) {
  await requireAdmin();
  await query("delete from contracts where id = $1", [idOf(form)]);
  done("/admin/contratti");
}

export async function savePush(sub) {
  await requireAdmin();
  const { endpoint, keys } = sub || {};
  if (!String(endpoint).startsWith("https://") || !keys?.p256dh || !keys?.auth) return;
  await query(
    "insert into push_subscriptions (endpoint, data) values ($1, $2::text::jsonb) on conflict (endpoint) do update set data = excluded.data",
    [endpoint, JSON.stringify({ endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } })]
  );
}
export async function removePush(endpoint) {
  await requireAdmin();
  await query("delete from push_subscriptions where endpoint = $1", [String(endpoint)]);
}
export async function testPush() {
  await requireAdmin();
  return notifyOwner({ title: "Notifica di prova", body: "Le notifiche di Smart Rent Car funzionano." });
}
