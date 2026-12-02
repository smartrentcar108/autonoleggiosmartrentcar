import Link from "next/link";
import { getCars, getSettings } from "@/lib/settings";
import { euro, waLink } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: `Tariffe noleggio auto${inTown(s)}`,
    description: `Tariffe del noleggio auto di ${s.name}${inTown(s)}: prezzo al giorno dei veicoli e richiesta di preventivo su WhatsApp.`,
    alternates: { canonical: "/tariffe" },
  };
}

export default async function Prices() {
  const [s, cars] = await Promise.all([getSettings(), getCars()]);
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">Tariffe</p><h1>Quanto costa <em>noleggiare</em></h1><p>{s.conditions}</p></div></div>
      <section className="wrap block">
        <div className="table-wrap prices">
          <table>
            <thead><tr><th>Auto</th><th>Categoria</th><th>Al giorno</th><th><span className="sr">Prenota</span></th></tr></thead>
            <tbody>{cars.map((c) => (
              <tr key={c.id}>
                <td><b>{c.name}</b></td>
                <td>{c.category}</td>
                <td className="price">{c.price_per_day ? <b>{euro(c.price_per_day)}</b> : "Su richiesta"}</td>
                <td><Link className="btn btn-brand" href={`/auto?scegli=${c.id}#prenota`}>Prenota</Link></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="more"><a className="btn btn-wa" href={waLink(s.whatsapp, "Ciao, vorrei un preventivo per un noleggio.")} target="_blank" rel="noopener">Chiedi un preventivo su WhatsApp</a></p>
      </section>
    </>
  );
}
