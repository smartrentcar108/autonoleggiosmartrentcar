"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const ITEMS = [
  ["/admin", "Prenotazioni", "calendar"],
  ["/admin/contratti", "Contratti", "file"],
  ["/admin/auto", "Auto", "car"],
  ["/admin/orari", "Orari", "clock"],
  ["/admin/sito", "Informazioni sito", "settings"],
];

export default function AdminNav() {
  const path = usePathname();
  const active = (href) => (href === "/admin" ? path === href : path.startsWith(href));
  return (
    <nav aria-label="Area riservata">
      {ITEMS.map(([href, label, icon]) => (
        <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>
          <Icon name={icon} />{label}
        </Link>
      ))}
    </nav>
  );
}
