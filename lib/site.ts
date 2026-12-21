import { profile } from "@/content/profile";
import { getDict, routes, locales, type Lang } from "@/lib/i18n";

export function baseUrl(): string {
  if (profile.siteUrl) return profile.siteUrl.replace(/\/$/, "");
  const v = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return v ? `https://${v}` : "http://localhost:3000";
}

export function navItems(lang: Lang) {
  const d = getDict(lang);
  return routes.map((r) => ({ key: r.key, path: r.path, label: d.nav[r.key] }));
}

export function pageMeta(lang: Lang, path: string, title: string, description: string) {
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { ...languages, "x-default": `/en${path}` } },
    openGraph: {
      title: `${title} — ${profile.name}`,
      description,
      url: `/${lang}${path}`,
      siteName: profile.name,
      locale: lang === "tr" ? "tr_TR" : "en_GB",
      type: "website" as const,
    },
    twitter: { card: "summary_large_image" as const, title: `${title} — ${profile.name}`, description },
  };
}
