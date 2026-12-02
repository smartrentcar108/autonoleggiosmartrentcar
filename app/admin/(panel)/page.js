import Link from "next/link";
import { ConfirmButton } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { itDate, nowRome, waLink } from "@/lib/format";
import { setBookingStatus } from "../actions";

// Ogni pagina controlla l'accesso anche da sola: il layout non basta a proteggere i dati.

function StatusButton({ id, status, label }) {
  return (
    <form action={setBookingStatus}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="status" value={status} />
      {status === "elimina"
        ? <ConfirmButton className="btn btn-line" message="Eliminare definitivamente questa prenotazione?">{label}</ConfirmButton>
        : <button className={`btn ${status === "confermata" ? "btn-wa" : "btn-line"}`}>{label}</button>}
    </form>
  );
}

export default async function Bookings({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  const rows = await query(
    `select id, car_name, name, phone, email, notes, status,
       to_char(start_at,'YYYY-MM-DD HH24:MI') as pickup, to_char(end_at,'YYYY-MM-DD HH24:MI') as dropoff
     from bookings order by (status = 'nuova') desc, start_at desc limit 200`);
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
              <span className={`pill pill-${b.status}`}>{b.status}</span>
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
              {b.status !== "confermata" && <StatusButton id={b.id} status="confermata" label="Conferma" />}
              {b.status !== "annullata" && <StatusButton id={b.id} status="annullata" label="Annulla" />}
              <Link className="btn btn-line" href={`/admin/contratti/nuovo?prenotazione=${b.id}`}>Contratto</Link>
              <StatusButton id={b.id} status="elimina" label="Elimina" />
            </div>
          </li>
        ))}</ul>
      )}
    </>
  );
}
