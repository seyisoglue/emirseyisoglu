import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "../globals.css";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { profile } from "@/content/profile";
import { getDict, isLang, locales, t } from "@/lib/i18n";
import { baseUrl, navItems } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(baseUrl()),
    title: { default: `${profile.name} — ${t(profile.tagline, lang)}`, template: `%s — ${profile.name}` },
    description: t(profile.intro, lang),
    authors: [{ name: profile.name }],
    creator: profile.name,
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4EFE6" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1D2B" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})();`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  const items = navItems(lang);
  const year = new Date().getFullYear();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: t(profile.title, lang),
    url: `${baseUrl()}/${lang}`,
    ...(profile.linkedin ? { sameAs: [profile.linkedin] } : {}),
  };

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {d.skip}
        </a>
        <Header
          lang={lang}
          name={profile.name}
          items={items}
          primary={["about", "expertise", "experience", "caseStudies", "vision"]}
        />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <p className="footer-tagline">{t(profile.tagline, lang)}</p>
              <p className="footer-alt">{t(profile.taglineAlt, lang)}</p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              {items.map((i) => (
                <Link key={i.key} href={`/${lang}${i.path}`}>
                  {i.label}
                </Link>
              ))}
            </nav>
            <div className="footer-meta">
              {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              )}
              <span>
                © {year} {profile.name}. {d.footer.rights}
              </span>
            </div>
          </div>
        </footer>
        <Reveal />
      </body>
    </html>
  );
}
