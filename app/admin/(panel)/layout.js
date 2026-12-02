import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../actions";

export const metadata = { title: "Area riservata", robots: { index: false } };

export default async function PanelLayout({ children }) {
  await requireAdmin();
  return (
    <>
      <header className="admin-bar">
        <div className="wrap">
          <Link href="/admin">Prenotazioni</Link>
          <Link href="/admin/contratti">Contratti</Link>
          <Link href="/admin/auto">Auto</Link>
          <Link href="/admin/orari">Orari</Link>
          <Link href="/admin/sito">Informazioni sito</Link>
          <Link href="/">Vedi il sito</Link>
          <form action={signOut}><button className="btn btn-line">Esci</button></form>
        </div>
      </header>
      <main className="wrap admin">{children}</main>
    </>
  );
}
