// Italiano su /, inglese su /en. Usabile sia dal server sia dal browser.
export const pick = (lang) => (it, en) => (lang === "en" ? en : it);
export const localePath = (lang, href) => (lang !== "en" ? href : href === "/" ? "/en" : `/en${href}`);
export const stripLang = (path) => path.replace(/^\/en(?=\/|$)/, "") || "/";
// canonical e hreflang per Google
export const alternates = (lang, path) => ({
  canonical: localePath(lang, path),
  languages: { it: path, en: localePath("en", path), "x-default": path },
});
