import Mosaic from "@/components/Mosaic";
import Values from "@/components/Values";
import { getSite } from "@/lib/settings";
import { alternates, pick } from "@/lib/i18n";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const { s, lang } = await getSite();
  return {
    title: pick(lang)(`Chi siamo: autonoleggio${inTown(s)}`, `About us: car rental${inTown(s)}`),
    description: `${s.name}: ${s.about}`,
    alternates: alternates(lang, "/chi-siamo"),
  };
}

export default async function About() {
  const { s, lang } = await getSite();
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">{pick(lang)("Chi siamo", "About us")}</p><h1>{s.tagline}<em>{inTown(s)}</em></h1><p>{s.about}</p></div></div>
      <section className="block grey"><div className="wrap"><Values lang={lang} conditions={s.conditions} /></div></section>
      <Mosaic lang={lang} />
    </>
  );
}
