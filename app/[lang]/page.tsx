import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { getDict, isLang, t, type Lang } from "@/lib/i18n";
import { navItems, pageMeta } from "@/lib/site";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { ...pageMeta(lang, "", profile.name, t(profile.description, lang)), title: { absolute: profile.name } };
}

export default async function Home({ params }: P) {
  const { lang: l } = await params;
  if (!isLang(l)) notFound();
  const lang = l as Lang;
  const d = getDict(lang);

  const contacts = [
    profile.linkedin && { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, external: true },
    profile.email && { label: d.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { label: d.contact.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  ].filter(Boolean) as { label: string; value: string; href: string; external?: boolean }[];

  return (
    <section className="home">
      <div className="container home-inner">
        <h1 className="home-name">{profile.name}</h1>

        <ul className="home-contact">
          {contacts.map((c) => (
            <li key={c.href}>
              <span>{c.label}</span>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {c.value}
              </a>
            </li>
          ))}
          {t(profile.location, lang) && (
            <li>
              <span>{lang === "tr" ? "Konum" : "Location"}</span>
              <span className="home-plain">{t(profile.location, lang)}</span>
            </li>
          )}
        </ul>

        <nav className="home-options" aria-label={d.nav.menu}>
          {navItems(lang).map((i, n) => (
            <Link key={i.key} href={`/${lang}${i.path}`}>
              <span className="home-n">{String(n + 1).padStart(2, "0")}</span>
              <span>{i.label}</span>
              <span aria-hidden>→</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
