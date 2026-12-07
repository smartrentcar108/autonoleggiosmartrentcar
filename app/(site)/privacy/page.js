import { getSite } from "@/lib/settings";
import { alternates, pick } from "@/lib/i18n";

export async function generateMetadata() {
  const { lang } = await getSite();
  const t = pick(lang);
  return {
    title: t("Privacy e cookie", "Privacy and cookies"),
    description: t("Informativa sul trattamento dei dati personali e sull'uso dei cookie.", "How we process personal data and use cookies."),
    alternates: alternates(lang, "/privacy"),
  };
}

export default async function Privacy() {
  const { s, lang } = await getSite();
  if (lang === "en") {
    return (
      <section className="wrap block prose">
        <h1>Privacy and cookies</h1>
        <h2>Data controller</h2>
        <p>{s.name} by {s.owner}, {s.address} {s.city}, VAT no. {s.vat}, {s.email}.</p>
        <h2>Which data and why</h2>
        <p>The booking form collects name, phone, optional email, dates and notes. We use them only to answer your request and manage the rental (art. 6(1)(b) of EU Regulation 2016/679). For the contract we also collect personal, tax and driving licence details, kept to meet legal obligations.</p>
        <h2>Retention and recipients</h2>
        <p>Data is kept for as long as needed for your request and for tax and legal obligations. The website and database are hosted by providers (Vercel and Supabase) that process data on our behalf. Booking status updates are sent via WhatsApp (Meta), which receives your phone number and the content of the message. We do not sell data to third parties.</p>
        <h2>Your rights</h2>
        <p>You can ask for access, correction, deletion, restriction or object by writing to {s.email}, and lodge a complaint with the Italian Data Protection Authority.</p>
        <h2>Cookies</h2>
        <p>The public website uses no profiling or statistics cookies. A technical cookie is used only to sign in to the staff area.</p>
      </section>
    );
  }
  return (
    <section className="wrap block prose">
      <h1>Privacy e cookie</h1>
      <h2>Titolare del trattamento</h2>
      <p>{s.name} di {s.owner}, {s.address} {s.city}, P.IVA {s.vat}, {s.email}.</p>
      <h2>Quali dati e perché</h2>
      <p>Il modulo di prenotazione raccoglie nome, telefono, email facoltativa, date e note. Li usiamo solo per rispondere alla richiesta e gestire il noleggio (art. 6, par. 1, lett. b del Regolamento UE 2016/679). Per il contratto raccogliamo anche i dati anagrafici, fiscali e della patente, conservati per gli obblighi di legge.</p>
      <h2>Conservazione e destinatari</h2>
      <p>I dati sono conservati per il tempo necessario alla richiesta e agli obblighi fiscali e legali. Il sito e il database sono ospitati da fornitori (Vercel e Supabase) che trattano i dati per nostro conto. Le comunicazioni sullo stato della prenotazione sono inviate tramite WhatsApp (Meta), che riceve il numero di telefono e il contenuto del messaggio. Non vendiamo i dati a terzi.</p>
      <h2>I tuoi diritti</h2>
      <p>Puoi chiedere accesso, rettifica, cancellazione, limitazione o opposizione scrivendo a {s.email}, e presentare reclamo al Garante per la protezione dei dati personali.</p>
      <h2>Cookie</h2>
      <p>Il sito pubblico non usa cookie di profilazione né di statistica. Un cookie tecnico viene usato solo per l&apos;accesso all&apos;area riservata.</p>
    </section>
  );
}
