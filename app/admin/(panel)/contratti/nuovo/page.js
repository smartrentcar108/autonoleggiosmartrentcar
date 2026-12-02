import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { COMPANY, FIELDS, placeholders } from "@/lib/contract-fields";
import { todayRome } from "@/lib/format";
import { createContract } from "../../../actions";

export default async function NewContract({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  const templates = await query("select id, name, body from contract_templates order by name");
  if (!templates.length) return <p>Crea prima un <Link href="/admin/contratti/modelli">modello di contratto</Link>.</p>;
  const template = templates.find((t) => t.id === Number(q.modello)) || templates[0];

  const values = { data_contratto: todayRome() };
  const bookingId = Number(q.prenotazione) || 0;
  if (bookingId) {
    const [b] = await query(
      `select b.name, b.phone, b.email, b.car_name, c.plate,
         to_char(b.start_at,'YYYY-MM-DD"T"HH24:MI') as pickup, to_char(b.end_at,'YYYY-MM-DD"T"HH24:MI') as dropoff
       from bookings b left join cars c on c.id = b.car_id where b.id = $1`, [bookingId]);
    if (b) Object.assign(values, { cliente_nome: b.name, telefono: b.phone, email: b.email, auto: b.car_name, targa: b.plate || "", ritiro: b.pickup, riconsegna: b.dropoff });
  }
  const keys = [...new Set(["cliente_nome", "data_contratto", ...placeholders(template.body)])].filter((k) => !COMPANY.includes(k));
  const order = Object.keys(FIELDS);
  const rank = (k) => (order.includes(k) ? order.indexOf(k) : order.length);
  keys.sort((a, b) => rank(a) - rank(b));

  return (
    <>
      <h1>Nuovo contratto</h1>
      <form method="get" className="grid">
        <label>Modello
          <select name="modello" defaultValue={template.id}>{templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
        </label>
        {bookingId > 0 && <input type="hidden" name="prenotazione" value={bookingId} />}
        <div><button className="btn btn-line">Usa questo modello</button></div>
      </form>
      <h2>Dati del cliente</h2>
      <form className="panel" action={createContract} key={`${template.id}-${bookingId}`}>
        <input type="hidden" name="template" value={template.id} />
        <div className="grid">
          {keys.map((k) => {
            const [label, type] = FIELDS[k] || [k.replace(/_/g, " "), "text"];
            return type === "textarea"
              ? <label className="wide" key={k}>{label}<textarea name={`f_${k}`} rows={3} /></label>
              : <label key={k}>{label}<input type={type} name={`f_${k}`} defaultValue={values[k] || ""} required={k === "cliente_nome" || k === "data_contratto"} /></label>;
          })}
        </div>
        <div className="actions"><button className="btn btn-brand">Crea contratto</button></div>
      </form>
    </>
  );
}
