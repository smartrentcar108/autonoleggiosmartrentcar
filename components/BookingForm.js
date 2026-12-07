"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { book } from "@/app/(site)/actions";
import { localePath, pick } from "@/lib/i18n";

export default function BookingForm({ lang, cars, today, initialCar, initialFrom = "", initialTo = "" }) {
  const [state, action, pending] = useActionState(book, {});
  const v = state.values || {};
  const t = pick(lang);
  const [from, setFrom] = useState(initialFrom);

  if (state.done) {
    return (
      <div className="ticket ticket-done" role="status">
        <h3>{t("Richiesta inviata: in attesa di conferma", "Request sent: awaiting confirmation")}</h3>
        <p>{state.car}, {t("dal", "from")} {state.start} {t("al", "to")} {state.end}. {t("Riceverai la nostra risposta su WhatsApp. Per avere risposta prima, avvisaci con un tocco.", "We will reply to you on WhatsApp. For a faster answer, let us know with one tap.")}</p>
        <a className="btn btn-wa" href={state.whatsapp} target="_blank" rel="noopener">{t("Avvisaci su WhatsApp", "Notify us on WhatsApp")}</a>
      </div>
    );
  }
  if (!cars.length) return <div className="ticket ticket-done"><p>{t("Al momento non ci sono auto prenotabili online. Chiamaci.", "No car can be booked online right now. Please call us.")}</p></div>;

  return (
    <form action={action} className="ticket" key={state.n || 0}>
      <input type="hidden" name="lang" value={lang} />
      <label className="wide">{t("Auto", "Car")}
        <select name="car" defaultValue={v.car || initialCar || cars[0].id}>
          {cars.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="day">{t("Giorno di ritiro", "Pick-up day")}
        <input type="date" name="from" min={today} required defaultValue={v.from || initialFrom} onChange={(e) => setFrom(e.target.value)} />
      </label>
      <label className="time">{t("Ora", "Time")}
        <input type="time" name="fromTime" required defaultValue={v.fromTime || "10:00"} />
      </label>
      <label className="day">{t("Giorno di riconsegna", "Return day")}
        <input type="date" name="to" min={from || v.from || today} required defaultValue={v.to || initialTo} />
      </label>
      <label className="time">{t("Ora", "Time")}
        <input type="time" name="toTime" required defaultValue={v.toTime || "10:00"} />
      </label>
      <label className="half">{t("Nome e cognome", "Full name")}
        <input name="name" autoComplete="name" required defaultValue={v.name} />
      </label>
      <label className="half">{t("Telefono (WhatsApp)", "Phone (WhatsApp)")}
        <input name="phone" type="tel" autoComplete="tel" required defaultValue={v.phone} />
      </label>
      <label className="wide">{t("Email (facoltativa)", "Email (optional)")}
        <input name="email" type="email" autoComplete="email" defaultValue={v.email} />
      </label>
      <label className="wide">{t("Note (facoltative)", "Notes (optional)")}
        <textarea name="notes" rows={2} defaultValue={v.notes} />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="wide check">
        <input type="checkbox" name="privacy" required />
        <span>{t("Ho letto l'", "I have read the ")}<Link href={localePath(lang, "/privacy")} target="_blank">{t("informativa privacy", "privacy notice")}</Link>{t(" e accetto di ricevere su WhatsApp la risposta alla richiesta", " and agree to receive the reply on WhatsApp")}</span>
      </label>
      {state.error && <p className="wide error" role="alert">{state.error}</p>}
      <button className="btn btn-brand wide" disabled={pending}>{pending ? t("Invio in corso…", "Sending…") : t("Richiedi prenotazione", "Request booking")}</button>
    </form>
  );
}
