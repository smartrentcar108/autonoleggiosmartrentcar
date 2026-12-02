import Hours from "@/components/Hours";
import { getSettings } from "@/lib/settings";
import { telLink, waLink } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: `Contatti e orari${inTown(s)}`,
    description: `Contatta ${s.name}, ${[s.address, s.city].filter(Boolean).join(", ")}: telefono ${s.phone}, WhatsApp, email e orari di apertura.`,
    alternates: { canonical: "/contatti" },
  };
}

export default async function Contact() {
  const s = await getSettings();
  const place = encodeURIComponent(`${s.name} ${s.address} ${s.city}`);
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">Parla con noi</p><h1>Contatti<em>{inTown(s)}</em></h1><p>{s.about}</p></div></div>
      <section className="wrap block two">
        <div className="card">
          <h2>Parla con noi</h2>
          <dl className="contacts">
            <dt>Telefono</dt><dd><a href={telLink(s.phone)}>{s.phone}</a></dd>
            <dt>WhatsApp</dt><dd><a href={waLink(s.whatsapp)} target="_blank" rel="noopener">{s.whatsapp}</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${s.email}`}>{s.email}</a></dd>
            <dt>Indirizzo</dt><dd>{s.address}{s.city && `, ${s.city}`}</dd>
          </dl>
          <p><a className="btn btn-brand" href={`https://www.google.com/maps/search/?api=1&query=${place}`} target="_blank" rel="noopener">Apri in Google Maps</a></p>
        </div>
        <div className="card">
          <h2>Orari</h2>
          <Hours settings={s} />
        </div>
      </section>
    </>
  );
}
