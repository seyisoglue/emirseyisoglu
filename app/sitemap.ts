import type { MetadataRoute } from "next";
import { getCaseSlugs } from "@/lib/cases";
import { locales } from "@/lib/i18n";
import { baseUrl, navItems } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = baseUrl();
  const paths = ["", ...navItems("en").map((i) => i.path), ...getCaseSlugs().map((s) => `/case-studies/${s}`)];
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${base}/${l}${p}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${base}/${x}${p}`])) },
    }))
  );
}
