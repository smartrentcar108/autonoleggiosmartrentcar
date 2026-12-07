import Link from "next/link";
import { ConfirmButton } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { itDate, nowRome, waLink } from "@/lib/format";
import { bookingMessage } from "@/lib/booking-message";
import { render } from "@/lib/messages";
import { setBookingStatus } from "../actions";

const STATUS = { nuova: "In attesa di conferma", confermata: "Confermata", annullata: "Rifiutata o annullata" };

// Ogni pagina controlla l'accesso anche da sola: il layout non basta a proteggere i dati.

function StatusButton({ id, status, label }) {
  return (
    <form action={setBookingStatus}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="status" value={status} />
      {status === "elimina"
        ? <ConfirmButton className="btn btn-line" message="Eliminare definitivamente questa prenotazione?">{label}</ConfirmButton>
        : <button className="btn btn-line">{label}</button>}
    </form>
  );
}

function ConfirmForm({ id, estimate }) {
  return (
    <form action={setBookingStatus} className="confirm">
      <input type="hidden" name="id" value={id} /><input type="hidden" name="status" value="confermata" />
      <label>Totale €<input name="total" inputMode="decimal" size={12} defaultValue={estimate ?? ""} placeholder="da concordare" /></label>
      <button className="btn btn-wa">Conferma</button>
    </form>
  );
}

export default async function Bookings({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  // totale proposto: giorni (di 24 ore, per eccesso) x prezzo al giorno
  const rows = await query(
    `select b.id, b.car_name, b.name, b.phone, b.email, b.notes, b.status,
       to_char(b.start_at,'YYYY-MM-DD HH24:MI') as pickup, to_char(b.end_at,'YYYY-MM-DD HH24:MI') as dropoff,
       (greatest(1, ceil(extract(epoch from (b.end_at - b.start_at)) / 86400))::int * c.price_per_day)::text as estimate
     from bookings b left join cars c on c.id = b.car_id
     order by (b.status = 'nuova') desc, b.start_at desc limit 200`);
  const notified = q.wa ? await bookingMessage(Number(q.id) || 0, String(q.tot || "")) : null;
  const [n] = await query(
    `select
       (select count(*)::int from bookings where status = 'nuova') as nuove,
       (select count(*)::int from bookings where status = 'confermata' and end_at >= $1::text::timestamp) as attive,
       (select count(*)::int from cars where active) as auto,
       (select count(*)::int from contracts) as contratti`, [nowRome()]);
  const stats = [
    [n.nuove, "Richieste da gestire", "/admin", n.nuove > 0],
    [n.attive, "Noleggi confermati in corso o futuri", "/admin"],
    [n.auto, "Auto visibili sul sito", "/admin/auto"],
    [n.contratti, "Contratti salvati", "/admin/contratti"],
  ];
  return (
    <>
      <h1>Prenotazioni</h1>
      {q.errore === "occupata" && <p className="error" role="alert">Non confermata: la stessa auto ha già una prenotazione confermata in quei giorni.</p>}
      {notified && q.wa === "inviato" && <p className="saved" role="status">Messaggio WhatsApp inviato a {notified.name}.</p>}
      {notified && q.wa !== "inviato" && (
        <p className="error" role="alert">
          Stato aggiornato, ma il messaggio WhatsApp a {notified.name} <strong>non è partito</strong>.{" "}
          <a href={waLink(notified.phone, render(notified.template, notified.lang, notified.params))} target="_blank" rel="noopener">Invialo a mano</a>
        </p>
      )}
      <ul className="stats">
        {stats.map(([value, label, href, hot]) => (
          <li key={label} className={hot ? "hot" : undefined}><Link href={href}><b>{value}</b><span>{label}</span></Link></li>
        ))}
      </ul>
      {!rows.length ? <div className="card empty"><p>Nessuna richiesta per ora. Quando un cliente prenota dal sito, la trovi qui.</p></div> : (
        <ul className="bookings">{rows.map((b) => (
          <li key={b.id} className={`booking booking-${b.status}`}>
            <div className="booking-head">
              <h2>{b.name}</h2>
              <span className={`pill pill-${b.status}`}>{STATUS[b.status]}</span>
            </div>
            <dl>
              <div><dt>Auto</dt><dd>{b.car_name}</dd></div>
              <div><dt>Ritiro</dt><dd>{itDate(b.pickup)}</dd></div>
              <div><dt>Riconsegna</dt><dd>{itDate(b.dropoff)}</dd></div>
              <div><dt>WhatsApp</dt><dd><a href={waLink(b.phone, `Ciao ${b.name}, ti scriviamo per la tua richiesta di noleggio (${b.car_name}, dal ${itDate(b.pickup)}).`)} target="_blank" rel="noopener">{b.phone}</a></dd></div>
              {b.email && <div><dt>Email</dt><dd>{b.email}</dd></div>}
            </dl>
            {b.notes && <p className="note">{b.notes}</p>}
            <div className="actions">
              {b.status !== "confermata" && <ConfirmForm id={b.id} estimate={b.estimate} />}
              {b.status === "nuova" && <StatusButton id={b.id} status="rifiuta" label="Rifiuta" />}
              {b.status === "confermata" && <StatusButton id={b.id} status="annullata" label="Annulla" />}
              <Link className="btn btn-line" href={`/admin/contratti/nuovo?prenotazione=${b.id}`}>Contratto</Link>
              <StatusButton id={b.id} status="elimina" label="Elimina" />
            </div>
          </li>
        ))}</ul>
      )}
    </>
  );
}
