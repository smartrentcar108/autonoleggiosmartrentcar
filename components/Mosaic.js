const TILES = [["chiavi", "Ritiri le chiavi"], ["sicilia", "Il tuo viaggio comincia qui"], ["guida", "E sei in strada"]];

export default function Mosaic() {
  return (
    <section className="mosaic">
      {TILES.map(([photo, text]) => (
        <div key={photo} className={`tile${photo === "sicilia" ? " tile-big" : ""}`}>
          <span className={`tile-bg photo-${photo}`} /><span>{text}</span>
        </div>
      ))}
    </section>
  );
}
