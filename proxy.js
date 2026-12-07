import { NextResponse } from "next/server";
import { stripLang } from "./lib/i18n";

// /en/... mostra la stessa pagina in inglese.
export function proxy(request) {
  const headers = new Headers(request.headers);
  const url = request.nextUrl.clone();
  const en = /^\/en(\/|$)/.test(url.pathname);
  headers.set("x-lang", en ? "en" : "it");
  if (!en) return NextResponse.next({ request: { headers } });
  url.pathname = stripLang(url.pathname);
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = { matcher: ["/((?!_next|media|.*\\..*).*)"] };
