"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { book } from "@/app/(site)/actions";

export default function BookingForm({ cars, today, initialCar, initialFrom = "", initialTo = "" }) {
  const [state, action, pending] = useActionState(book, {});
  const v = state.values || {};
  const [from, setFrom] = useState(initialFrom);

  if (state.done) {
    return (
      <div className="ticket ticket-done" role="status">
        <h3>Richiesta inviata</h3>
        <p>{state.car}, dal {state.start} al {state.end}. La prenotazione è valida solo dopo la nostra conferma.</p>
        <a className="btn btn-wa" href={state.whatsapp} target="_blank" rel="noopener">Scrivici su WhatsApp</a>
      </div>
    );
  }
  if (!cars.length) return <div className="ticket ticket-done"><p>Al momento non ci sono auto prenotabili online. Chiamaci.</p></div>;

  return (
    <form action={action} className="ticket" key={state.n || 0}>
      <label className="wide">Auto
        <select name="car" defaultValue={v.car || initialCar || cars[0].id}>
          {cars.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="day">Giorno di ritiro
        <input type="date" name="from" min={today} required defaultValue={v.from || initialFrom} onChange={(e) => setFrom(e.target.value)} />
      </label>
      <label className="time">Ora
        <input type="time" name="fromTime" required defaultValue={v.fromTime || "10:00"} />
      </label>
      <label className="day">Giorno di riconsegna
        <input type="date" name="to" min={from || v.from || today} required defaultValue={v.to || initialTo} />
      </label>
      <label className="time">Ora
        <input type="time" name="toTime" required defaultValue={v.toTime || "10:00"} />
      </label>
      <label className="half">Nome e cognome
        <input name="name" autoComplete="name" required defaultValue={v.name} />
      </label>
      <label className="half">Telefono
        <input name="phone" type="tel" autoComplete="tel" required defaultValue={v.phone} />
      </label>
      <label className="wide">Email (facoltativa)
        <input name="email" type="email" autoComplete="email" defaultValue={v.email} />
      </label>
      <label className="wide">Note (facoltative)
        <textarea name="notes" rows={2} defaultValue={v.notes} />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="wide check">
        <input type="checkbox" name="privacy" required />
        <span>Ho letto l&apos;<Link href="/privacy" target="_blank">informativa privacy</Link></span>
      </label>
      {state.error && <p className="wide error" role="alert">{state.error}</p>}
      <button className="btn btn-brand wide" disabled={pending}>{pending ? "Invio in corso…" : "Richiedi prenotazione"}</button>
    </form>
  );
}
