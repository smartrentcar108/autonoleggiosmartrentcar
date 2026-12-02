import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/AdminUI";
import Brand from "@/components/Brand";
import { getSettings } from "@/lib/settings";
import { isAdmin } from "@/lib/auth";

export const metadata = { title: "Accesso", robots: { index: false } };

export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  const s = await getSettings();
  return (
    <main className="login">
      <div className="login-card">
        <div className="login-brand"><Brand settings={s} /></div>
        <div className="login-body">
          <h1>Area riservata</h1>
          <LoginForm />
          <p><Link href="/">Torna al sito</Link></p>
        </div>
      </div>
    </main>
  );
}
