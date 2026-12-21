import Link from "next/link";
import { notFound } from "next/navigation";
import { getCase, getCaseSlugs } from "@/lib/cases";
import { getDict, isLang, locales, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import Framework from "@/components/Frameworks";
import { DraftBadge } from "@/components/ui";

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
                <span className={`type-tag type-${c.type}`}>{d.cases.types[c.type]}</span>
                <span>{c.category}</span>
                {c.date && <span>{c.date}</span>}
                {c.draft && <DraftBadge d={d} />}
              </p>
              <h1 className="display">{c.title}</h1>
              <p className="lead">{c.summary}</p>
            </div>
            <dl className="case-facts">
              {c.company && (
                <div>
                  <dt>Company</dt>
                  <dd>{c.company}</dd>
                </div>
              )}
              {c.frameworkNames.length > 0 && (
                <div>
                  <dt>{d.cases.frameworks}</dt>
                  <dd>{c.frameworkNames.map((f) => fwLabel[f] ?? f).join(" · ")}</dd>
                </div>
              )}
              {c.tags.length > 0 && (
                <div>
                  <dt>Tags</dt>
                  <dd>{c.tags.join(" · ")}</dd>
                </div>
              )}
            </dl>
          </div>
          <p className="type-note">{d.cases.typeNotes[c.type]}</p>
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
            ) : (
              <Framework key={i} name={p.name} data={c.frameworks} lang={lang} />
            )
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
            <Link href={`/${lang}/contact`} className="btn btn-primary">
              {d.cta.contact}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
