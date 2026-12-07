"use client";
import { usePathname } from "next/navigation";
import { localePath, stripLang } from "@/lib/i18n";

// Bandiere disegnate: le emoji delle bandiere su Windows non si vedono.
const FLAGS = {
  en: <><path fill="#012169" d="M0 0h60v40H0z" /><path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" /><path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" /><path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" /><path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" /></>,
  it: <><path fill="#fff" d="M0 0h60v40H0z" /><path fill="#008c45" d="M0 0h20v40H0z" /><path fill="#cd212a" d="M40 0h20v40H40z" /></>,
};

// Link normale (non <Link>): cambiando lingua la pagina si ricarica per intero.
export default function LangSwitch({ lang }) {
  const other = lang === "en" ? "it" : "en";
  return (
    <a className="lang" href={localePath(other, stripLang(usePathname()))} hrefLang={other} lang={other} aria-label={other === "en" ? "EN, English version" : "IT, versione italiana"}>
      <svg viewBox="0 0 60 40" aria-hidden="true">{FLAGS[other]}</svg>
      {other.toUpperCase()}
    </a>
  );
}
