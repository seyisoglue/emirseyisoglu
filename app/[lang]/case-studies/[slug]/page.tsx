import Link from "next/link";
import { notFound } from "next/navigation";
import { getCase, getCaseSlugs } from "@/lib/cases";
import { getDict, isLang, locales, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import Framework from "@/components/Frameworks";
import { profile } from "@/content/profile";

type P = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => getCaseSlugs().map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const c = getCase(slug, lang);
  if (!c) return {};
  const m = pageMeta(lang, `/case-studies/${slug}`, c.title, c.summary);
  return { ...m, openGraph: { ...m.openGraph, type: "article" as const } };
}

const fwLabel: Record<string, string> = { swot: "SWOT", pestle: "PESTLE", stp: "STP", fourP: "4P", porter: "Porter" };

export default async function CasePage({ params }: P) {
  const { lang: l, slug } = await params;
  if (!isLang(l)) notFound();
  const lang = l as Lang;
  const c = getCase(slug, lang);
  if (!c) notFound();
  const d = getDict(lang);

  return (
    <article className="case">
      <header className="case-hero">
        <div className="container">
          <Link href={`/${lang}/case-studies`} className="back-link">
            <span aria-hidden>←</span> {d.cases.back}
          </Link>
          <div className="case-hero-grid">
            <div>
              <p className="case-kicker">
                <span className="type-tag">{d.cases.types[c.type]}</span>
                <span>{c.category}</span>
                {c.date && <span>{c.date}</span>}
              </p>
              <h1 className="display">{c.title}</h1>
              <p className="lead">{c.summary}</p>
            </div>
            <dl className="case-facts">
              {c.company && (
                <div>
                  <dt>{d.cases.company}</dt>
                  <dd>{c.company}</dd>
                </div>
              )}
              {c.context && (
                <div>
                  <dt>{d.cases.context}</dt>
                  <dd>{c.context}</dd>
                </div>
              )}
              {c.role && (
                <div>
                  <dt>{d.cases.role}</dt>
                  <dd>{c.role}</dd>
                </div>
              )}
              {c.frameworkNames.length > 0 && (
                <div>
                  <dt>{d.cases.frameworks}</dt>
                  <dd>{c.frameworkNames.map((f) => fwLabel[f] ?? f).join(" · ")}</dd>
                </div>
              )}
            </dl>
          </div>
          {c.disclaimer && <p className="type-note">{c.disclaimer}</p>}
          {c.fallback && <p className="type-note">{d.enOnly}</p>}
        </div>
      </header>

      <div className="container case-layout">
        <aside className="case-toc">
          <nav className="toc sticky" aria-label={d.cases.onThisPage}>
            <p className="label">{d.cases.onThisPage}</p>
            <ol>
              {c.toc.map((h, i) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {h.text}
                  </a>
                </li>
              ))}
              {c.sources.length > 0 && (
                <li>
                  <a href="#sources">
                    <span>{String(c.toc.length + 1).padStart(2, "0")}</span>
                    {d.cases.sources}
                  </a>
                </li>
              )}
            </ol>
          </nav>
        </aside>
        <div className="case-body">
          {c.parts.map((p, i) =>
            p.kind === "html" ? (
              <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
            ) : p.kind === "framework" ? (
              <Framework key={i} name={p.name} data={c.frameworks} lang={lang} />
            ) : p.kind === "video" && c.video ? (
              <figure key={i} className="case-video reveal">
                <video controls preload="none" playsInline poster={c.video.poster} aria-label={d.cases.film}>
                  <source src={c.video.src} type="video/mp4" />
                </video>
                {c.video.caption && <figcaption>{c.video.caption}</figcaption>}
              </figure>
            ) : p.kind === "gallery" ? (
              <div key={i} className="case-gallery">
                {c.gallery.map((g) => (
                  <figure key={g.src} className={`reveal${g.wide ? " is-wide" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.src} alt={g.caption ?? ""} loading="lazy" />
                    {g.caption && <figcaption>{g.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            ) : null
          )}
          {c.downloads.length > 0 && (
            <section className="downloads">
              <h2 className="label">{d.cases.downloads}</h2>
              <ul>
                {c.downloads.map((f) => (
                  <li key={f.href}>
                    <a href={f.href} target="_blank" rel="noopener" className="btn btn-ghost">
                      {f.label} ↓
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {c.sources.length > 0 && (
            <section id="sources" className="sources">
              <h2>{d.cases.sources}</h2>
              <ol>
                {c.sources.map((s, i) => (
                  <li key={i}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.title}
                      </a>
                    ) : (
                      <span>{s.title}</span>
                    )}
                    {(s.publisher || s.year) && <span className="muted"> — {[s.publisher, s.year].filter(Boolean).join(", ")}</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="case-end">
            <Link href={`/${lang}/case-studies`} className="btn btn-ghost">
              ← {d.cases.back}
            </Link>
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                {d.cta.contact}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
