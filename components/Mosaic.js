const TILES = [["chiavi", "Ritiri le chiavi", "Pick up the keys"], ["sicilia", "Il tuo viaggio comincia qui", "Your journey starts here"], ["guida", "E sei in strada", "And you're on the road"]];

export default function Mosaic({ lang }) {
  return (
    <section className="mosaic">
      {TILES.map(([photo, it, en]) => (
        <div key={photo} className={`tile${photo === "sicilia" ? " tile-big" : ""}`}>
          <span className={`tile-bg photo-${photo}`} /><span>{lang === "en" ? en : it}</span>
        </div>
      ))}
    </section>
  );
}
