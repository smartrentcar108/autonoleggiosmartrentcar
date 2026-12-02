import Mosaic from "@/components/Mosaic";
import Values from "@/components/Values";
import { getSettings } from "@/lib/settings";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: `Chi siamo: autonoleggio${inTown(s)}`,
    description: `${s.name}: ${s.about}`,
    alternates: { canonical: "/chi-siamo" },
  };
}

export default async function About() {
  const s = await getSettings();
  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">Chi siamo</p><h1>{s.tagline}<em>{inTown(s)}</em></h1><p>{s.about}</p></div></div>
      <section className="block grey"><div className="wrap"><Values conditions={s.conditions} /></div></section>
      <Mosaic />
    </>
  );
}
