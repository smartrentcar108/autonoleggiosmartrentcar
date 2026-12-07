import Link from "next/link";
import { getCars, getSite } from "@/lib/settings";
import { alternates, localePath, pick } from "@/lib/i18n";
import { spec } from "@/lib/categories";
import { euro, waLink } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const { s, lang } = await getSite();
  const t = pick(lang);
  return {
    title: t(`Tariffe noleggio auto${inTown(s)}`, `Car rental rates${inTown(s)}`),
    description: t(`Tariffe del noleggio auto di ${s.name}${inTown(s)}: prezzo al giorno dei veicoli e richiesta di preventivo su WhatsApp.`, `${s.name} car rental rates${inTown(s)}: daily price per vehicle and quote requests on WhatsApp.`),
    alternates: alternates(lang, "/tariffe"),
  };
}

export default async function Prices() {
  const [{ s, lang }, cars] = await Promise.all([getSite(), getCars()]);
  const t = pick(lang);
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">{t("Tariffe", "Rates")}</p><h1>{t("Quanto costa", "What it costs")} <em>{t("noleggiare", "to rent")}</em></h1><p>{s.conditions}</p></div></div>
      <section className="wrap block">
        <div className="table-wrap prices">
          <table>
            <thead><tr><th>{t("Auto", "Car")}</th><th>{t("Categoria", "Category")}</th><th>{t("Al giorno", "Per day")}</th><th><span className="sr">{t("Prenota", "Book")}</span></th></tr></thead>
            <tbody>{cars.map((c) => (
              <tr key={c.id}>
                <td><b>{c.name}</b></td>
                <td>{spec(c.category, lang)}</td>
                <td className="price">{c.price_per_day ? <b>{euro(c.price_per_day)}</b> : t("Su richiesta", "On request")}</td>
                <td><Link className="btn btn-brand" href={localePath(lang, `/auto?scegli=${c.id}#prenota`)}>{t("Prenota", "Book")}</Link></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="more"><a className="btn btn-wa" href={waLink(s.whatsapp, t("Ciao, vorrei un preventivo per un noleggio.", "Hello, I would like a rental quote."))} target="_blank" rel="noopener">{t("Chiedi un preventivo su WhatsApp", "Ask for a quote on WhatsApp")}</a></p>
      </section>
    </>
  );
}
