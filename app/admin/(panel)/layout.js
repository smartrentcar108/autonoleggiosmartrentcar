import Link from "next/link";
import AdminNav from "@/components/AdminNav";
import Brand from "@/components/Brand";
import Icon from "@/components/Icon";
import { getSettings } from "@/lib/settings";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../actions";

export const metadata = { title: "Area riservata", robots: { index: false } };

export default async function PanelLayout({ children }) {
  await requireAdmin();
  const s = await getSettings();
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link href="/admin" className="brand-link"><Brand settings={s} /></Link>
        <AdminNav />
        <div className="side-foot">
          <Link className="side-link" href="/"><Icon name="eye" /><span>Vedi il sito</span></Link>
          <form action={signOut}><button className="side-link"><Icon name="exit" /><span>Esci</span></button></form>
        </div>
      </aside>
      <main className="admin">{children}</main>
    </div>
  );
}
