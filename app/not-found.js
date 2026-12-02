import Link from "next/link";

export const metadata = { title: "Pagina non trovata" };

export default function NotFound() {
  return <main className="wrap block"><h1>Pagina non trovata</h1><p><Link href="/">Torna alla home</Link></p></main>;
}
