import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import CarCard from "@/components/CarCard";
import Heading from "@/components/Heading";
import { CATEGORIES, findCategory } from "@/lib/categories";
import { query } from "@/lib/db";
import { getCars, getSettings } from "@/lib/settings";
import { itDate, todayRome } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: `Auto a noleggio${inTown(s)}`,
    description: `Le auto a noleggio di ${s.name}${inTown(s)}: scegli il modello e le date e invia la richiesta di prenotazione online.`,
    alternates: { canonical: "/auto" },
  };
}

const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);

export default async function Cars({ searchParams }) {
  const [s, all, q] = await Promise.all([getSettings(), getCars(), searchParams]);
  const category = findCategory(q.cat);
  const from = isDate(q.dal) ? q.dal : "";
  const to = isDate(q.al) && q.al >= from ? q.al : "";

  // Con le date: esclude le auto con una prenotazione confermata in quei giorni.
  const busy = from
    ? await query(
        "select distinct car_id from bookings where status = 'confermata' and start_at < ($2::text::date + 1) and end_at > $1::text::date",
        [from, to || from])
    : [];
  const taken = new Set(busy.map((b) => b.car_id));
  const cars = all.filter((c) => !taken.has(c.id) && (!category || category.match.test(c.category)));
  const bookable = cars.length ? cars : all;
  const filtered = Boolean(category || from);

  return (
    <>
      <div className="page-head"><div className="wrap"><p className="eyebrow">Il nostro parco auto</p><h1>Le auto a noleggio<em>{inTown(s)}</em></h1><p>{s.conditions}</p></div></div>
      <section className="wrap block">
        <nav className="chips" aria-label="Categorie">
          <Link href="/auto" aria-current={!category ? "page" : undefined}>Tutte le auto</Link>
          {CATEGORIES.map((c) => <Link key={c.id} href={`/auto?cat=${c.id}`} aria-current={category?.id === c.id ? "page" : undefined}>{c.name}</Link>)}
        </nav>
        {from && <p className="result" role="status">Disponibilità {to && to !== from ? `dal ${itDate(from)} al ${itDate(to)}` : `il ${itDate(from)}`}. La prenotazione è valida dopo la nostra conferma.</p>}
        {cars.length
          ? <div className="cars">{cars.map((c) => <CarCard key={c.id} car={c} />)}</div>
          : <div className="card empty"><p>{filtered ? "Nessuna auto corrisponde alla ricerca. Cambia date o categoria, oppure scrivici su WhatsApp." : "Le auto saranno pubblicate a breve."}</p></div>}
      </section>
      <section className="grey" id="prenota">
        <div className="wrap block narrow">
          <Heading eyebrow="Prenota online" title="Richiedi la tua auto" />
          <BookingForm key={`${q.scegli}-${q.cat}-${from}-${to}`} initialCar={Number(q.scegli) || undefined} initialFrom={from} initialTo={to}
            cars={bookable.map(({ id, name }) => ({ id, name }))} today={todayRome()} />
        </div>
      </section>
    </>
  );
}
