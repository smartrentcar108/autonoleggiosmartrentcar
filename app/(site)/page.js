import Link from "next/link";
import { preload } from "react-dom";
import BookingForm from "@/components/BookingForm";
import Heading, { Accent } from "@/components/Heading";
import Icon from "@/components/Icon";
import Mosaic from "@/components/Mosaic";
import SearchBar from "@/components/SearchBar";
import Values from "@/components/Values";
import { CATEGORIES } from "@/lib/categories";
import { getCars, getSite } from "@/lib/settings";
import { alternates, localePath, pick } from "@/lib/i18n";
import { todayRome } from "@/lib/format";
import { inTown, place } from "@/lib/site";

export async function generateMetadata() {
  const { s, lang } = await getSite();
  return { title: { absolute: `${s.name}${inTown(s)} | ${s.tagline}` }, alternates: alternates(lang, "/") };
}

const FEATURES = {
  it: [["calendar", "Prenotazione", "rapida"], ["shield", "Massima", "sicurezza"], ["pin", "Assistenza", "dedicata"]],
  en: [["calendar", "Quick", "booking"], ["shield", "Maximum", "safety"], ["pin", "Dedicated", "support"]],
};

export default async function Home() {
  preload("/foto/hero-auto.webp", { as: "image", fetchPriority: "high" });
  const [{ s, lang }, cars] = await Promise.all([getSite(), getCars()]);
  const t = pick(lang);
  const today = todayRome();
  return (
    <>
      <section className="hero">
        <img className="hero-car" src="/foto/hero-auto.webp" width={952} height={400} alt={t(`Auto a noleggio${inTown(s)}, sullo sfondo l'Etna`, `Rental car${inTown(s)}, with Mount Etna in the background`)} />
        <div className="wrap hero-text">
          <p className="eyebrow">{s.tagline}{inTown(s)}</p>
          <h1><Accent text={s.heroTitle.replace("'", "’")} words={3} /></h1>
          <p>{s.heroText}</p>
          <ul>
            {FEATURES[lang].map(([icon, a, b]) => <li key={a}><Icon name={icon} /><span>{a}<br />{b}</span></li>)}
          </ul>
        </div>
      </section>

      <div className="wrap"><SearchBar lang={lang} town={place(s).town} today={today} /></div>

      <section className="fleet">
        <div className="wrap">
          <Heading eyebrow={t("Il nostro parco auto", "Our fleet")} title={t("Scegli il veicolo perfetto per te", "Choose the perfect car for you")} text={t("Un'ampia selezione di auto per ogni esigenza, dal viaggio in città ai lunghi spostamenti.", "A wide choice of cars for every need, from city trips to long journeys.")} />
          <ul className="categories">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={localePath(lang, `/auto?cat=${c.id}`)}>
                  <img src={`/foto/cat-${c.id}.webp`} width={300} height={112} alt={t(`Noleggio ${c.name}${inTown(s)}`, `${c.nameEn || c.name} rental${inTown(s)}`)} loading="lazy" />
                  <span><b>{t(c.name, c.nameEn || c.name)}</b><small>{t(c.text, c.textEn)}</small></span>
                  <i aria-hidden="true"><Icon name="arrow" /></i>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block grey">
        <div className="wrap">
          <Heading eyebrow={t("Perché sceglierci", "Why choose us")} title={t("Noleggiare qui è semplice", "Renting here is easy")} words={1} text={s.about} />
          <Values lang={lang} conditions={s.conditions} />
        </div>
      </section>

      <Mosaic lang={lang} />

      <section className="split" id="prenota">
        <div className="split-form">
          <p className="eyebrow">{t("Prenota online", "Book online")}</p>
          <h2>{t("Richiedi la", "Request")} <em>{t("tua auto", "your car")}</em></h2>
          <BookingForm lang={lang} cars={cars.map(({ id, name }) => ({ id, name }))} today={today} />
        </div>
        <div className="split-photo photo-chiavi" />
      </section>
    </>
  );
}
