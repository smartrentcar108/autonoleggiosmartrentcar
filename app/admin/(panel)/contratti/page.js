import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { itDate } from "@/lib/format";

export default async function Contracts({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  const name = String(q.nome || "").trim().slice(0, 100);
  const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v || "") ? v : "");
  const from = date(q.dal), to = date(q.al);
  const where = [], params = [];
  const add = (sql, value) => { params.push(value); where.push(sql.replace("?", `$${params.length}`)); };
  if (name) add("customer_name ilike ?", `%${name.replace(/[\\%_]/g, "\\$&")}%`);
  if (from) add("contract_date >= ?::text::date", from);
  if (to) add("contract_date <= ?::text::date", to);
  const rows = await query(
    `select id, title, customer_name, to_char(contract_date,'YYYY-MM-DD') as day from contracts
     ${where.length ? "where " + where.join(" and ") : ""} order by contract_date desc, id desc limit 300`, params);
  return (
    <>
      <h1>Contratti</h1>
      <div className="actions">
        <Link className="btn btn-brand" href="/admin/contratti/nuovo">Nuovo contratto</Link>
        <Link className="btn btn-line" href="/admin/contratti/modelli">Modelli</Link>
      </div>
      <h2>Cerca</h2>
      <form className="panel grid" method="get" key={`${name}|${from}|${to}`}>
        <label>Nome del cliente<input name="nome" defaultValue={name} /></label>
        <label>Dal giorno<input type="date" name="dal" defaultValue={from} /></label>
        <label>Al giorno<input type="date" name="al" defaultValue={to} /></label>
        <div className="actions"><button className="btn btn-ink">Cerca</button><Link href="/admin/contratti">Azzera</Link></div>
      </form>
      <p className="muted">Per un giorno preciso metti la stessa data in entrambe le caselle.</p>
      {!rows.length ? <p>{where.length ? "Nessun contratto corrisponde alla ricerca." : "Non hai ancora creato contratti."}</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Data</th><th>Cliente</th><th>Modello</th></tr></thead>
          <tbody>{rows.map((c) => (
            <tr key={c.id}><td>{itDate(c.day)}</td><td><Link href={`/admin/contratti/${c.id}`}>{c.customer_name}</Link></td><td>{c.title}</td></tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
