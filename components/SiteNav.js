"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [["/", "Home"], ["/auto", "Le Auto"], ["/tariffe", "Tariffe"], ["/chi-siamo", "Chi Siamo"], ["/contatti", "Contatti"]];

export default function SiteNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principale">
      {ITEMS.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
