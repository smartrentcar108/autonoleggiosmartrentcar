"use client";
import { useActionState, useState } from "react";
import { signIn } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  return (
    <form action={action} className="grid">
      <label className="wide">Password
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {state.error && <p className="wide error" role="alert">{state.error}</p>}
      <button className="btn btn-brand wide" disabled={pending}>Entra</button>
    </form>
  );
}

export function ConfirmButton({ children, message, ...props }) {
  return <button {...props} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>{children}</button>;
}

export function PrintButton() {
  return <button type="button" className="btn btn-brand" onClick={() => window.print()}>Stampa o salva in PDF</button>;
}

async function load(file) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width; canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);
  return canvas;
}
function resize(source, max, type, x = 0, y = 0, w = source.width, h = source.height) {
  const k = Math.min(1, max / Math.max(w, h));
  const out = document.createElement("canvas");
  out.width = Math.round(w * k); out.height = Math.round(h * k);
  out.getContext("2d").drawImage(source, x, y, w, h, 0, 0, out.width, out.height);
  return out.toDataURL(type, 0.85);
}

// Ridimensiona la foto nel browser prima di inviarla.
export function PhotoInput() {
  const [data, setData] = useState("");
  const [error, setError] = useState("");
  return (
    <label>Foto
      <input type="file" accept="image/png,image/jpeg,image/webp" onChange={async (e) => {
        const file = e.target.files[0];
        if (!file) return setData("");
        try { setData(resize(await load(file), 1200, "image/jpeg")); setError(""); }
        catch { setData(""); setError("File non leggibile: usa una foto JPG o PNG."); }
      }} />
      <input type="hidden" name="image" value={data} />
      {error && <span className="error">{error}</span>}
      {data && <img className="thumb" src={data} alt="Anteprima" />}
    </label>
  );
}

// Logo: toglie i margini a tinta unita e usa quel colore come colore principale.
export function LogoAndColors({ brand, ink, silver, current }) {
  const [data, setData] = useState("");
  const [color, setColor] = useState(brand);
  const [error, setError] = useState("");

  async function pick(e) {
    const file = e.target.files[0];
    if (!file) return setData("");
    try {
      const canvas = await load(file);
      const { width, height } = canvas;
      const px = canvas.getContext("2d").getImageData(0, 0, width, height).data;
      const at = (x, y) => (y * width + x) * 4;
      const b = at(2, 2);
      const bg = [px[b], px[b + 1], px[b + 2], px[b + 3]];
      let x1 = width, y1 = height, x2 = -1, y2 = -1;
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const i = at(x, y);
        const differs = bg[3] < 20 ? px[i + 3] > 20 : Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2]) > 60;
        if (differs) { if (x < x1) x1 = x; if (x > x2) x2 = x; if (y < y1) y1 = y; if (y > y2) y2 = y; }
      }
      if (x2 < 0) { x1 = 0; y1 = 0; x2 = width - 1; y2 = height - 1; }
      const pad = Math.round(Math.max(width, height) * 0.015);
      x1 = Math.max(0, x1 - pad); y1 = Math.max(0, y1 - pad); x2 = Math.min(width - 1, x2 + pad); y2 = Math.min(height - 1, y2 + pad);
      setData(resize(canvas, 800, "image/png", x1, y1, x2 - x1 + 1, y2 - y1 + 1));
      const saturated = Math.max(...bg.slice(0, 3)) - Math.min(...bg.slice(0, 3)) > 60;
      if (bg[3] > 200 && saturated) setColor("#" + bg.slice(0, 3).map((n) => n.toString(16).padStart(2, "0")).join(""));
      setError("");
    } catch { setData(""); setError("File non leggibile: usa il logo in PNG o JPG."); }
  }

  const src = data || current;
  return (
    <div className="grid">
      <label className="wide">Logo (PNG o JPG)
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} />
        <input type="hidden" name="logo" value={data} />
      </label>
      {error && <p className="wide error">{error}</p>}
      {src && <div className="wide"><span className="logo-preview" style={{ background: color }}><img className="logo" src={src} alt="Anteprima logo" /></span></div>}
      {current && <label className="wide check"><input type="checkbox" name="removeLogo" /> Rimuovi il logo attuale</label>}
      <label>Colore principale<input type="color" name="colorBrand" value={color} onChange={(e) => setColor(e.target.value)} /></label>
      <label>Colore scuro<input type="color" name="colorInk" defaultValue={ink} /></label>
      <label>Colore chiaro<input type="color" name="colorSilver" defaultValue={silver} /></label>
    </div>
  );
}
