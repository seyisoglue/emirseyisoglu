import Link from "next/link";
import { about, goals, profile } from "@/content/profile";
import { getDict, t, tl } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { Monogram, PageHero } from "@/components/ui";

export const generateMetadata = metaFor("/about", (d) => ({ title: d.about.title, lead: d.about.lead }));

export default async function About({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const sections = [
    ...about.map((s) => ({ id: s.id, title: t(s.title, lang), body: tl(s.body, lang) })),
    { id: "heading", title: d.home.goals, body: goals.map((g) => `${t(g.horizon, lang)} — ${t(g.text, lang)}`) },
  ];

  return (
    <>
      <PageHero eyebrow={d.nav.about} title={d.about.lead} />
      <section className="section section-flush">
        <div className="container about-layout">
          <aside className="about-aside">
            <div className="sticky">
              {profile.portrait && <Monogram src={profile.portrait} name={profile.name} size="sm" />}
              <nav className="toc" aria-label={d.nav.about}>
                <ol>
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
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
                <h2 className="h2">{s.title}</h2>
                <div className="chapter-body">
                  {s.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
            <div className="inline-links">
              <Link href={`/${lang}/case-studies`} className="text-link">
                {d.cta.work} <span aria-hidden>→</span>
              </Link>
              <Link href={`/${lang}/resume`} className="text-link">
                {d.cta.resume} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
