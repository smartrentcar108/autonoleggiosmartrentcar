import Link from "next/link";
import { preload } from "react-dom";
import BookingForm from "@/components/BookingForm";
import Heading, { Accent } from "@/components/Heading";
import Icon from "@/components/Icon";
import Mosaic from "@/components/Mosaic";
import SearchBar from "@/components/SearchBar";
import Values from "@/components/Values";
import { CATEGORIES } from "@/lib/categories";
import { getCars, getSettings } from "@/lib/settings";
import { todayRome } from "@/lib/format";
import { inTown, place } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return { title: { absolute: `${s.name}${inTown(s)} | ${s.tagline}` }, alternates: { canonical: "/" } };
}

const FEATURES = [["calendar", "Prenotazione", "rapida"], ["shield", "Massima", "sicurezza"], ["pin", "Assistenza", "dedicata"]];

export default async function Home() {
  preload("/foto/hero-auto.webp", { as: "image", fetchPriority: "high" });
  const [s, cars] = await Promise.all([getSettings(), getCars()]);
  const today = todayRome();
  return (
    <>
      <section className="hero">
        <img className="hero-car" src="/foto/hero-auto.webp" width={952} height={400} alt={`Auto a noleggio${inTown(s)}, sullo sfondo l'Etna`} />
        <div className="wrap hero-text">
          <p className="eyebrow">{s.tagline}{inTown(s)}</p>
          <h1><Accent text={s.heroTitle.replace("'", "’")} words={3} /></h1>
          <p>{s.heroText}</p>
          <ul>
            {FEATURES.map(([icon, a, b]) => <li key={a}><Icon name={icon} /><span>{a}<br />{b}</span></li>)}
          </ul>
        </div>
      </section>

      <div className="wrap"><SearchBar town={place(s).town} today={today} /></div>

      <section className="fleet">
        <div className="wrap">
          <Heading eyebrow="Il nostro parco auto" title="Scegli il veicolo perfetto per te" text="Un'ampia selezione di auto per ogni esigenza, dal viaggio in città ai lunghi spostamenti." />
          <ul className="categories">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/auto?cat=${c.id}`}>
                  <img src={`/foto/cat-${c.id}.webp`} width={300} height={112} alt={`Noleggio ${c.name}${inTown(s)}`} loading="lazy" />
                  <span><b>{c.name}</b><small>{c.text}</small></span>
                  <i aria-hidden="true"><Icon name="arrow" /></i>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block grey">
        <div className="wrap">
          <Heading eyebrow="Perché sceglierci" title="Noleggiare qui è semplice" words={1} text={s.about} />
          <Values conditions={s.conditions} />
        </div>
      </section>

      <Mosaic />

      <section className="split" id="prenota">
        <div className="split-form">
          <p className="eyebrow">Prenota online</p>
          <h2>Richiedi la <em>tua auto</em></h2>
          <BookingForm cars={cars.map(({ id, name }) => ({ id, name }))} today={today} />
        </div>
        <div className="split-photo photo-chiavi" />
      </section>
    </>
  );
}
