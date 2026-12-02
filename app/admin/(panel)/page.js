import Link from "next/link";
import { ConfirmButton } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { itDate, waLink } from "@/lib/format";
import { setBookingStatus } from "../actions";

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

export default async function Bookings({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  const rows = await query(
    `select id, car_name, name, phone, email, notes, status,
       to_char(start_at,'YYYY-MM-DD HH24:MI') as pickup, to_char(end_at,'YYYY-MM-DD HH24:MI') as dropoff
     from bookings order by (status = 'nuova') desc, start_at desc limit 200`);
  return (
    <>
      <h1>Prenotazioni</h1>
      {q.errore === "occupata" && <p className="error" role="alert">Non confermata: la stessa auto ha già una prenotazione confermata in quei giorni.</p>}
      {!rows.length ? <p>Nessuna richiesta per ora. Quando un cliente prenota dal sito, la trovi qui.</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Stato</th><th>Cliente</th><th>Auto</th><th>Ritiro e riconsegna</th><th>Azioni</th></tr></thead>
          <tbody>{rows.map((b) => (
            <tr key={b.id}>
              <td className={`status status-${b.status}`}>{b.status}</td>
              <td><b>{b.name}</b><br /><a href={waLink(b.phone, `Ciao ${b.name}, ti scriviamo per la tua richiesta di noleggio (${b.car_name}, dal ${itDate(b.pickup)}).`)} target="_blank" rel="noopener">{b.phone}</a>
                {b.email && <><br />{b.email}</>}{b.notes && <><br /><span className="muted">{b.notes}</span></>}</td>
              <td>{b.car_name}</td>
              <td>{itDate(b.pickup)}<br />{itDate(b.dropoff)}</td>
              <td><div className="actions">
                {b.status !== "confermata" && <StatusButton id={b.id} status="confermata" label="Conferma" />}
                {b.status !== "annullata" && <StatusButton id={b.id} status="annullata" label="Annulla" />}
                <Link className="btn btn-line" href={`/admin/contratti/nuovo?prenotazione=${b.id}`}>Contratto</Link>
                <StatusButton id={b.id} status="elimina" label="Elimina" />
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
