"use client";
import { usePathname } from "next/navigation";
import { localePath, stripLang } from "@/lib/i18n";

// Link normale (non <Link>): cambiando lingua la pagina si ricarica per intero.
export default function LangSwitch({ lang }) {
  const other = lang === "en" ? "it" : "en";
  return (
    <a className="lang" href={localePath(other, stripLang(usePathname()))} hrefLang={other} lang={other} aria-label={other === "en" ? "EN, English version" : "IT, versione italiana"}>
      {other.toUpperCase()}
    </a>
  );
}
