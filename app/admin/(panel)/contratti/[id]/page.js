import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmButton, PrintButton } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { deleteContract, updateContract } from "../../../actions";

export default async function Contract({ params }) {
  await requireAdmin();
  const id = Number((await params).id);
  const [c] = Number.isInteger(id) ? await query("select id, customer_name, body from contracts where id = $1", [id]) : [];
  if (!c) notFound();
  return (
    <>
      <div className="actions no-print">
        <PrintButton />
        <Link className="btn btn-line" href="/admin/contratti">Torna ai contratti</Link>
      </div>
      <div className="paper">{c.body}</div>
      <div className="no-print">
        <details className="panel" style={{ marginTop: "1.5rem" }}>
          <summary>Correggi il testo</summary>
          <form action={updateContract} key={c.body}>
            <input type="hidden" name="id" value={c.id} />
            <textarea name="body" rows={20} defaultValue={c.body} aria-label="Testo del contratto" />
            <div className="actions"><button className="btn btn-brand">Salva testo</button></div>
          </form>
        </details>
        <form action={deleteContract}>
          <input type="hidden" name="id" value={c.id} />
          <ConfirmButton className="btn btn-line" message={`Eliminare definitivamente il contratto di ${c.customer_name}?`}>Elimina contratto</ConfirmButton>
        </form>
      </div>
    </>
  );
}
