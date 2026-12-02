import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap() {
  return ["/", "/auto", "/tariffe", "/chi-siamo", "/contatti", "/privacy"].map((path) => ({ url: `${siteUrl()}${path}` }));
}
