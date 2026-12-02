import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

// /admin non è bloccato qui: ha "noindex", che i motori devono poter leggere.
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl()}/sitemap.xml` };
}
