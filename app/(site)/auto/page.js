import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import CarCard from "@/components/CarCard";
import Heading from "@/components/Heading";
import { CATEGORIES, findCategory } from "@/lib/categories";
import { query } from "@/lib/db";
import { getCars, getSite } from "@/lib/settings";
import { alternates, localePath, pick } from "@/lib/i18n";
import { itDate, todayRome } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const { s, lang } = await getSite();
  const t = pick(lang);
  return {
    title: t(`Auto a noleggio${inTown(s)}`, `Rental cars${inTown(s)}`),
    description: t(`Le auto a noleggio di ${s.name}${inTown(s)}: scegli il modello e le date e invia la richiesta di prenotazione online.`, `${s.name} rental cars${inTown(s)}: choose a model and your dates and send your booking request online.`),
    alternates: alternates(lang, "/auto"),
  };
}

const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);

export default async function Cars({ searchParams }) {
  const [{ s, lang }, all, q] = await Promise.all([getSite(), getCars(), searchParams]);
  const t = pick(lang);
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
      <div className="page-head"><div className="wrap"><p className="eyebrow">{t("Il nostro parco auto", "Our fleet")}</p><h1>{t("Le auto a noleggio", "Rental cars")}<em>{inTown(s)}</em></h1><p>{s.conditions}</p></div></div>
      <section className="wrap block">
        <nav className="chips" aria-label={t("Categorie", "Categories")}>
          <Link href={localePath(lang, "/auto")} aria-current={!category ? "page" : undefined}>{t("Tutte le auto", "All cars")}</Link>
          {CATEGORIES.map((c) => <Link key={c.id} href={localePath(lang, `/auto?cat=${c.id}`)} aria-current={category?.id === c.id ? "page" : undefined}>{t(c.name, c.nameEn || c.name)}</Link>)}
        </nav>
        {from && <p className="result" role="status">{t("Disponibilità", "Availability")} {to && to !== from ? t(`dal ${itDate(from)} al ${itDate(to)}`, `from ${itDate(from)} to ${itDate(to)}`) : t(`il ${itDate(from)}`, `on ${itDate(from)}`)}. {t("La prenotazione è valida dopo la nostra conferma.", "The booking is valid once we confirm it.")}</p>}
        {cars.length
          ? <div className="cars">{cars.map((c) => <CarCard key={c.id} car={c} lang={lang} />)}</div>
          : <div className="card empty"><p>{filtered ? t("Nessuna auto corrisponde alla ricerca. Cambia date o categoria, oppure scrivici su WhatsApp.", "No car matches your search. Change dates or category, or message us on WhatsApp.") : t("Le auto saranno pubblicate a breve.", "Our cars will be published soon.")}</p></div>}
      </section>
      <section className="grey" id="prenota">
        <div className="wrap block narrow">
          <Heading eyebrow={t("Prenota online", "Book online")} title={t("Richiedi la tua auto", "Request your car")} />
          <BookingForm lang={lang} key={`${q.scegli}-${q.cat}-${from}-${to}`} initialCar={Number(q.scegli) || undefined} initialFrom={from} initialTo={to}
            cars={bookable.map(({ id, name }) => ({ id, name }))} today={todayRome()} />
        </div>
      </section>
    </>
  );
}
