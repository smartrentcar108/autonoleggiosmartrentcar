import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { DAYS, itDate } from "@/lib/format";
import { saveHours } from "../../actions";

const LABELS = { am1: "apre", am2: "chiude", pm1: "riapre", pm2: "chiude la sera" };

export default async function AdminHours({ searchParams }) {
  await requireAdmin();
  const [s, q] = await Promise.all([getSettings(), searchParams]);
  return (
    <>
      <h1>Orari</h1>
      {q.salvato && <p className="saved" role="status">Salvato.</p>}
      <p>Lascia vuote le caselle per i momenti di chiusura. Per un orario continuato compila solo le prime due. Le prenotazioni online accettano solo orari di apertura.</p>
      <form className="panel" action={saveHours} key={JSON.stringify([s.hours, s.closedDates])}>
        <label className="check"><input type="checkbox" name="h24" defaultChecked={s.h24} /> Aperto 24 ore su 24, tutti i giorni (gli orari qui sotto vengono ignorati)</label>
        {DAYS.map((day, i) => (
          <div className="hours-row" key={day}>
            <strong>{day}</strong>
            {Object.entries(LABELS).map(([k, label]) => (
              <input key={k} type="time" name={`${k}_${i}`} defaultValue={s.hours[i][k]} aria-label={`${day}, ${label}`} />
            ))}
          </div>
        ))}
        <h2>Chiusure straordinarie</h2>
        <label>Una data per riga, per esempio 25/12/2026
          <textarea name="closed" rows={5} defaultValue={s.closedDates.map(itDate).join("\n")} />
        </label>
        <div className="actions"><button className="btn btn-brand">Salva orari</button></div>
      </form>
    </>
  );
}
