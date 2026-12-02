import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/AdminUI";
import { isAdmin } from "@/lib/auth";

export const metadata = { title: "Accesso", robots: { index: false } };

export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="wrap block" style={{ maxWidth: 420 }}>
      <h1>Area riservata</h1>
      <LoginForm />
      <p><Link href="/">Torna al sito</Link></p>
    </main>
  );
}
