import { Figtree } from "next/font/google";
import { getSettings } from "@/lib/settings";
import { inTown, siteUrl } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font" });

export async function generateMetadata() {
  const s = await getSettings();
  const icon = s.logoId ? `/media/${s.logoId}` : "/icon.png";
  const where = [s.address, s.city].filter(Boolean).join(", ");
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: `${s.tagline}${inTown(s)} | ${s.name}`, template: `%s | ${s.name}` },
    description: `${s.tagline}${inTown(s)}: ${s.name}, ${where}. Noleggio auto con richiesta di prenotazione online o su WhatsApp.`,
    openGraph: { type: "website", locale: "it_IT", siteName: s.name, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${s.name} ${s.tagline}` }] },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
    icons: { icon, apple: icon },
  };
}

const hex = (c, fallback) => (/^#[0-9a-f]{6}$/i.test(c) ? c : fallback);

// Testo bianco o scuro sopra il colore del logo, secondo la luminosità.
function on(c) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? "#17110f" : "#ffffff";
}

export const viewport = { themeColor: "#c50417" };

export default async function RootLayout({ children }) {
  const s = await getSettings();
  const brand = hex(s.colorBrand, "#c50417");
  const ink = hex(s.colorInk, "#17110f");
  const vars = { "--brand": brand, "--on-brand": on(brand), "--ink": ink, "--on-ink": on(ink), "--silver": hex(s.colorSilver, "#e4e5e8") };
  return (
    <html lang="it" className={figtree.variable} style={vars} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
