import { Figtree } from "next/font/google";
import { getSite } from "@/lib/settings";
import { getLang } from "@/lib/lang";
import { pick } from "@/lib/i18n";
import { inTown, siteUrl } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font" });

export async function generateMetadata() {
  const { s, lang } = await getSite();
  const t = pick(lang);
  const icon = s.logoId ? `/media/${s.logoId}` : "/icon.png";
  const where = [s.address, s.city].filter(Boolean).join(", ");
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: `${s.tagline}${inTown(s)} | ${s.name}`, template: `%s | ${s.name}` },
    description: `${s.tagline}${inTown(s)}: ${s.name}, ${where}. ${t("Noleggio auto con richiesta di prenotazione online o su WhatsApp.", "Car rental with booking requests online or on WhatsApp.")}`,
    openGraph: { type: "website", locale: t("it_IT", "en_GB"), siteName: s.name, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${s.name} ${s.tagline}` }] },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
    icons: { icon, apple: icon },
  };
}

export const viewport = { themeColor: "#c50417" };

export default async function RootLayout({ children }) {
  return (
    <html lang={await getLang()} className={figtree.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
