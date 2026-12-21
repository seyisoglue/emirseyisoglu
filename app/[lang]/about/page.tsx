import Link from "next/link";
import { about, profile } from "@/content/profile";
import { getDict, t, tl, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { DraftBadge, Monogram, PageHero } from "@/components/ui";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/about", (d) => ({ title: d.about.title, lead: d.about.lead }));

export default async function About({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const sections = visible(about);

  return (
    <>
      <PageHero eyebrow={d.nav.about} title={d.about.lead} />
      <section className="section section-flush">
        <div className="container about-layout">
          <aside className="about-aside">
            <div className="sticky">
              <Monogram src={profile.portrait} name={profile.name} size="sm" />
              <nav className="toc" aria-label={d.nav.about}>
                <ol>
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        {t(s.title, lang)}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
          <div className="about-main">
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="chapter reveal">
                <p className="chapter-num">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2">
                  {t(s.title, lang)} {s.draft && <DraftBadge d={d} />}
                </h2>
                <div className="chapter-body">
                  {tl(s.body, lang).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
                {s.id === "vision" && (
                  <Link href={`/${lang}/vision`} className="text-link">
                    {d.nav.vision} <span aria-hidden>→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
