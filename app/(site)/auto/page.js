import BookingForm from "@/components/BookingForm";
import CarCard from "@/components/CarCard";
import { getCars, getSettings } from "@/lib/settings";
import { todayRome } from "@/lib/format";
import { inTown } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: `Auto a noleggio${inTown(s)}`,
    description: `Le auto a noleggio di ${s.name}${inTown(s)}: scegli il modello e le date e invia la richiesta di prenotazione online.`,
    alternates: { canonical: "/auto" },
  };
}

export default async function Cars({ searchParams }) {
  const [s, cars, q] = await Promise.all([getSettings(), getCars(), searchParams]);
  return (
    <>
      <div className="page-head photo-guida"><div className="wrap"><h1>Le auto a noleggio{inTown(s)}</h1><p>{s.conditions}</p></div></div>
      <section className="wrap block"><div className="cars">{cars.map((c) => <CarCard key={c.id} car={c} />)}</div></section>
      <section className="grey" id="prenota">
        <div className="wrap block narrow">
          <h2 className="title">Prenota</h2>
          <BookingForm key={q.scegli || "x"} initialCar={Number(q.scegli) || undefined} cars={cars.map(({ id, name }) => ({ id, name }))} today={todayRome()} />
        </div>
      </section>
    </>
  );
}
