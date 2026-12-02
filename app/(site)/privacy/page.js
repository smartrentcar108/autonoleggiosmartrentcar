import { getSettings } from "@/lib/settings";

export const metadata = {
  title: "Privacy e cookie",
  description: "Informativa sul trattamento dei dati personali e sull'uso dei cookie.",
  alternates: { canonical: "/privacy" },
};

export default async function Privacy() {
  const s = await getSettings();
  return (
    <section className="wrap block prose">
      <h1>Privacy e cookie</h1>
      <h2>Titolare del trattamento</h2>
      <p>{s.name} di {s.owner}, {s.address} {s.city}, P.IVA {s.vat}, {s.email}.</p>
      <h2>Quali dati e perché</h2>
      <p>Il modulo di prenotazione raccoglie nome, telefono, email facoltativa, date e note. Li usiamo solo per rispondere alla richiesta e gestire il noleggio (art. 6, par. 1, lett. b del Regolamento UE 2016/679). Per il contratto raccogliamo anche i dati anagrafici, fiscali e della patente, conservati per gli obblighi di legge.</p>
      <h2>Conservazione e destinatari</h2>
      <p>I dati sono conservati per il tempo necessario alla richiesta e agli obblighi fiscali e legali. Il sito e il database sono ospitati da fornitori (Vercel e Supabase) che trattano i dati per nostro conto. Non vendiamo i dati a terzi.</p>
      <h2>I tuoi diritti</h2>
      <p>Puoi chiedere accesso, rettifica, cancellazione, limitazione o opposizione scrivendo a {s.email}, e presentare reclamo al Garante per la protezione dei dati personali.</p>
      <h2>Cookie</h2>
      <p>Il sito pubblico non usa cookie di profilazione né di statistica. Un cookie tecnico viene usato solo per l&apos;accesso all&apos;area riservata.</p>
    </section>
  );
}
