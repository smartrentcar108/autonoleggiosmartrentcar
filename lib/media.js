import "server-only";
import { query } from "./db";

// Accetta solo immagini raster in formato data URL (niente SVG: può contenere script).
export async function saveImage(dataUrl) {
  const m = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ""));
  if (!m || m[2].length > 2_500_000) return null;
  const rows = await query("insert into media (mime, data) values ($1, $2) returning id", [m[1], m[2]]);
  return rows[0].id;
}
