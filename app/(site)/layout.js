import Link from "next/link";
import Brand from "@/components/Brand";
import Hours from "@/components/Hours";
import SiteNav from "@/components/SiteNav";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getSite } from "@/lib/settings";
import { localePath, pick } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";
import { telLink, waLink } from "@/lib/format";
import { businessSchema } from "@/lib/site";

export default async function SiteLayout({ children }) {
  const { s, lang } = await getSite();
  const t = pick(lang);
  const to = (href) => localePath(lang, href);
  const wa = waLink(s.whatsapp, t("Ciao, vorrei informazioni su un noleggio.", "Hello, I would like some information about renting a car."));
  const schema = JSON.stringify(businessSchema(s)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      {/* Intro all'apertura: solo CSS, il layout non si ricrea cambiando pagina */}
      <div className="intro" aria-hidden="true"><Brand settings={s} /><span /></div>
      <a className="skip" href="#contenuto">{t("Vai al contenuto", "Skip to content")}</a>
      <header className="top">
        <div className="wrap top-in">
          <Link href={to("/")} className="brand-link"><Brand settings={s} /></Link>
          <SiteNav lang={lang} />
          <LangSwitch lang={lang} />
          <a className="top-wa" href={wa} target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp</a>
        </div>
      </header>
      <main id="contenuto">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <Link href={to("/")} className="brand-link"><Brand settings={s} /></Link>
            <p>{s.name} {t("di", "by")} {s.owner}<br />{t("P.IVA", "VAT no.")} {s.vat}</p>
          </div>
          <div>
            <h2>{t("Contatti", "Contacts")}</h2>
            <address>
              {s.address}{s.city && <><br />{s.city}</>}<br />
              <a href={telLink(s.phone)}>{s.phone}</a><br />
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </address>
          </div>
          <div>
            <h2>{t("Orari di apertura", "Opening hours")}</h2>
            <Hours settings={s} />
          </div>
          <div>
            <h2>Link</h2>
            <p><Link href={to("/auto")}>{t("Le auto", "Our cars")}</Link><br /><Link href={to("/tariffe")}>{t("Tariffe", "Rates")}</Link><br /><Link href={to("/chi-siamo")}>{t("Chi siamo", "About us")}</Link><br /><Link href={to("/contatti")}>{t("Contatti", "Contacts")}</Link><br /><Link href={to("/privacy")}>{t("Privacy e cookie", "Privacy and cookies")}</Link><br /><Link href="/admin">{t("Area riservata", "Staff area")}</Link></p>
          </div>
        </div>
      </footer>
      <a className="wa-float" href={wa} target="_blank" rel="noopener" aria-label={t("Scrivici su WhatsApp", "Message us on WhatsApp")}>
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
