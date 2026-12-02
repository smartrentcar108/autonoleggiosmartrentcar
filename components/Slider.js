"use client";
import { useEffect, useState } from "react";

export default function Slider({ slides }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i, slides.length]);

  return (
    <section className="slider">
      {slides.map((s, n) => (
        <div key={s.photo} className={`slide photo-${s.photo}${n === i ? " on" : ""}`} aria-hidden={n !== i} inert={n !== i}>
          <div className="slide-text">
            {n === 0 ? <h1>{s.title}</h1> : <p className="slide-title">{s.title}</p>}
            <p>{s.text}</p>
            <a className="btn btn-brand" href={s.href}>{s.cta}</a>
          </div>
        </div>
      ))}
      <div className="dots">
        {slides.map((s, n) => (
          <button key={s.photo} type="button" aria-label={`Immagine ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />
        ))}
      </div>
    </section>
  );
}
