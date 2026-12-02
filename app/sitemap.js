import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap() {
  return ["/", "/auto", "/contatti", "/privacy"].map((path) => ({ url: `${siteUrl()}${path}` }));
}
