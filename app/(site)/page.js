import Link from "next/link";
import { preload } from "react-dom";
import BookingForm from "@/components/BookingForm";
import CarCard from "@/components/CarCard";
import Icon from "@/components/Icon";
import Slider from "@/components/Slider";
import { getCars, getSettings } from "@/lib/settings";
import { todayRome, waLink } from "@/lib/format";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  preload("/foto/hero.jpg", { as: "image", fetchPriority: "high" });
  const [s, cars] = await Promise.all([getSettings(), getCars()]);
  const slides = [
    { photo: "hero", title: s.heroTitle, text: s.heroText, href: "#prenota", cta: "Prenota ora" },
    { photo: "guida", title: "Parti quando vuoi", text: "Scegli giorni e orari: ti confermiamo noi la disponibilità.", href: "/auto", cta: "Guarda le auto" },
    { photo: "sicilia", title: "La Sicilia al tuo ritmo", text: "Per lavoro, vacanze o quando la tua auto è ferma.", href: waLink(s.whatsapp, "Ciao, vorrei informazioni su un noleggio."), cta: "Scrivici su WhatsApp" },
  ];
  return (
    <>
      <Slider slides={slides} />

      <section className="block grey center">
        <div className="wrap">
          <h2 className="title">Chi siamo</h2>
          <p className="lead">{s.about}</p>
          <ul className="values">
            <li><span className="badge-icon"><Icon name="calendar" /></span><h3>Prenotazione semplice</h3><p>Bastano nome, telefono e le date. Nessun pagamento online.</p></li>
            <li><span className="badge-icon"><Icon name="chat" /></span><h3>Contatto diretto</h3><p>Parli con noi al telefono o su WhatsApp, senza centralini.</p></li>
            <li><span className="badge-icon"><Icon name="shield" /></span><h3>Condizioni chiare</h3><p>{s.conditions}</p></li>
          </ul>
        </div>
      </section>

      <section className="mosaic">
        <div className="tile"><span className="tile-bg photo-chiavi" /><span>Ritiri le chiavi</span></div>
        <div className="tile tile-big"><span className="tile-bg photo-sicilia" /><span>Il tuo viaggio comincia qui</span></div>
        <div className="tile"><span className="tile-bg photo-guida" /><span>E sei in strada</span></div>
      </section>

      <section className="block center">
        <div className="wrap">
          <h2 className="title">Le nostre auto</h2>
          <div className="cars">{cars.slice(0, 3).map((c) => <CarCard key={c.id} car={c} />)}</div>
          <p className="more"><Link className="btn btn-ink" href="/auto">Tutte le auto</Link></p>
        </div>
      </section>

      <section className="split" id="prenota">
        <div className="split-form">
          <h2 className="title left">Prenota online</h2>
          <BookingForm cars={cars.map(({ id, name }) => ({ id, name }))} today={todayRome()} />
        </div>
        <div className="split-photo photo-chiavi" />
      </section>
    </>
  );
}
