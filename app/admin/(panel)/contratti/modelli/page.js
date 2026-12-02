import Link from "next/link";
import { ConfirmButton } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { query } from "@/lib/db";
import { COMPANY, FIELDS } from "@/lib/contract-fields";
import { deleteTemplate, saveTemplate } from "../../../actions";

function TemplateForm({ t = {} }) {
  return (
    <form action={saveTemplate}>
      <input type="hidden" name="id" value={t.id || ""} />
      <div className="grid">
        <label className="wide">Nome del modello<input name="name" defaultValue={t.name || ""} required /></label>
        <label className="wide">Testo del contratto<textarea name="body" rows={18} defaultValue={t.body || ""} required /></label>
      </div>
      <div className="actions"><button className="btn btn-brand">Salva modello</button></div>
    </form>
  );
}

export default async function Templates({ searchParams }) {
  await requireAdmin();
  const q = await searchParams;
  const templates = await query("select id, name, body from contract_templates order by name");
  return (
    <>
      <p><Link href="/admin/contratti">Torna ai contratti</Link></p>
      <h1>Modelli di contratto</h1>
      {q.salvato && <p className="saved" role="status">Salvato.</p>}
      <p>Incolla il tuo contratto e, dove va un dato che cambia, scrivi il segnaposto tra doppie graffe. Puoi anche inventarne di nuovi: comparirà una casella da compilare.</p>
      <p className="muted" style={{ overflowWrap: "anywhere" }}>{[...Object.keys(FIELDS), ...COMPANY].map((k) => `{{${k}}}`).join("  ")}</p>
      <details className="panel"><summary>Nuovo modello</summary><TemplateForm /></details>
      {templates.map((t) => (
        <details className="panel" key={t.id}>
          <summary>{t.name}</summary>
          <TemplateForm t={t} />
          <form action={deleteTemplate} className="actions">
            <input type="hidden" name="id" value={t.id} />
            <ConfirmButton className="btn btn-line" message="Eliminare il modello? I contratti già creati restano.">Elimina modello</ConfirmButton>
          </form>
        </details>
      ))}
    </>
  );
}
