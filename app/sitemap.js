import { siteUrl } from "@/lib/site";
import { localePath } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default function sitemap() {
  const url = siteUrl();
  return ["/", "/auto", "/tariffe", "/chi-siamo", "/contatti", "/privacy"].flatMap((path) => {
    const languages = { it: `${url}${path}`, en: `${url}${localePath("en", path)}` };
    return Object.values(languages).map((u) => ({ url: u, alternates: { languages } }));
  });
}
