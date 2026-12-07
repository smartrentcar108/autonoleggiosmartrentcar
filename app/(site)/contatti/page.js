import Hours from "@/components/Hours";
import { getSite } from "@/lib/settings";
import { alternates, pick } from "@/lib/i18n";
import { telLink, waLink } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const { s, lang } = await getSite();
  const t = pick(lang);
  const where = [s.address, s.city].filter(Boolean).join(", ");
  return {
    title: t(`Contatti e orari${inTown(s)}`, `Contacts and opening hours${inTown(s)}`),
    description: t(`Contatta ${s.name}, ${where}: telefono ${s.phone}, WhatsApp, email e orari di apertura.`, `Contact ${s.name}, ${where}: phone ${s.phone}, WhatsApp, email and opening hours.`),
    alternates: alternates(lang, "/contatti"),
  };
}

export default async function Contact() {
  const { s, lang } = await getSite();
  const t = pick(lang);
  const place = encodeURIComponent(`${s.name} ${s.address} ${s.city}`);
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">{t("Parla con noi", "Talk to us")}</p><h1>{t("Contatti", "Contacts")}<em>{inTown(s)}</em></h1><p>{s.about}</p></div></div>
      <section className="wrap block two">
        <div className="card">
          <h2>{t("Parla con noi", "Talk to us")}</h2>
          <dl className="contacts">
            <dt>{t("Telefono", "Phone")}</dt><dd><a href={telLink(s.phone)}>{s.phone}</a></dd>
            <dt>WhatsApp</dt><dd><a href={waLink(s.whatsapp)} target="_blank" rel="noopener">{s.whatsapp}</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${s.email}`}>{s.email}</a></dd>
            <dt>{t("Indirizzo", "Address")}</dt><dd>{s.address}{s.city && `, ${s.city}`}</dd>
          </dl>
          <p><a className="btn btn-brand" href={`https://www.google.com/maps/search/?api=1&query=${place}`} target="_blank" rel="noopener">{t("Apri in Google Maps", "Open in Google Maps")}</a></p>
        </div>
        <div className="card">
          <h2>{t("Orari", "Opening hours")}</h2>
          <Hours settings={s} />
        </div>
      </section>
    </>
  );
}
