"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, pick, stripLang } from "@/lib/i18n";

const ITEMS = [["/", "Home", "Home"], ["/auto", "Le Auto", "Cars"], ["/tariffe", "Tariffe", "Rates"], ["/chi-siamo", "Chi Siamo", "About Us"], ["/contatti", "Contatti", "Contacts"]];

export default function SiteNav({ lang }) {
  // senza "/en", così server e browser leggono lo stesso percorso
  const path = stripLang(usePathname());
  const t = pick(lang);
  return (
    <nav aria-label={t("Principale", "Main")}>
      {ITEMS.map(([href, it, en]) => (
        <Link key={href} href={localePath(lang, href)} aria-current={path === href ? "page" : undefined}>{t(it, en)}</Link>
      ))}
    </nav>
  );
}
