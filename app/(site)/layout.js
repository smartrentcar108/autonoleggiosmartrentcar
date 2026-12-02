import Link from "next/link";
import Brand from "@/components/Brand";
import Hours from "@/components/Hours";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getSettings } from "@/lib/settings";
import { telLink, waLink } from "@/lib/format";
import { businessSchema } from "@/lib/site";

export default async function SiteLayout({ children }) {
  const s = await getSettings();
  const wa = waLink(s.whatsapp, "Ciao, vorrei informazioni su un noleggio.");
  const schema = JSON.stringify(businessSchema(s)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      {/* Intro all'apertura: solo CSS, il layout non si ricrea cambiando pagina */}
      <div className="intro" aria-hidden="true"><Brand settings={s} /><span /></div>
      <a className="skip" href="#contenuto">Vai al contenuto</a>
      <header className="top">
        <div className="wrap top-in">
          <Link href="/" className="brand-link"><Brand settings={s} /></Link>
          <nav aria-label="Principale">
            <Link href="/">Home</Link>
            <Link href="/auto">Le auto</Link>
            <Link href="/contatti">Contatti</Link>
          </nav>
          <a className="top-wa" href={wa} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp</a>
        </div>
      </header>
      <main id="contenuto">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <Link href="/" className="brand-link"><Brand settings={s} /></Link>
            <p>{s.name} di {s.owner}<br />P.IVA {s.vat}</p>
          </div>
          <div>
            <h2>Contatti</h2>
            <address>
              {s.address}{s.city && <><br />{s.city}</>}<br />
              <a href={telLink(s.phone)}>{s.phone}</a><br />
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </address>
          </div>
          <div>
            <h2>Orari di apertura</h2>
            <Hours settings={s} />
          </div>
          <div>
            <h2>Link</h2>
            <p><Link href="/auto">Le auto</Link><br /><Link href="/contatti">Contatti</Link><br /><Link href="/privacy">Privacy e cookie</Link><br /><Link href="/admin">Area riservata</Link></p>
          </div>
        </div>
      </footer>
      <a className="wa-float" href={wa} target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
