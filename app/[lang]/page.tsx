import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, highlights, strengths, inventories } from "@/content/profile";
import { experience, education } from "@/content/career";
import { getCases } from "@/lib/cases";
import { getDict, isLang, t, tl, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import { Monogram, SectionHead, formatPeriod } from "@/components/ui";
import { CaseCard } from "@/components/CaseLibrary";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { ...pageMeta(lang, "", profile.name, t(profile.intro, lang)), title: { absolute: `${profile.name} — ${t(profile.tagline, lang)}` } };
}

export default async function Home({ params }: P) {
  const { lang: l } = await params;
  if (!isLang(l)) notFound();
  const lang = l as Lang;
  const d = getDict(lang);
  const cases = getCases(lang).filter((c) => c.featured);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow reveal">{t(profile.title, lang)}</p>
            <h1 className="hero-name reveal">
              {profile.name.split(" ").map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </h1>
            <p className="hero-tagline reveal">{t(profile.tagline, lang)}</p>
            <p className="hero-intro reveal">{t(profile.intro, lang)}</p>
            <div className="hero-actions reveal">
              <Link href={`/${lang}/case-studies`} className="btn btn-primary">
                {d.cta.work}
              </Link>
              <Link href={`/${lang}/resume`} className="btn btn-ghost">
                {d.cta.resume}
              </Link>
            </div>
          </div>
          <aside className="hero-side reveal">
            {profile.portrait && <Monogram src={profile.portrait} name={profile.name} />}
            <dl className="facts">
              {profile.facts.map((f) => (
                <div key={f.label.en}>
                  <dt>{t(f.label, lang)}</dt>
                  <dd>{t(f.value, lang)}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <h2 className="sr-only">{d.home.highlights}</h2>
          <dl className="stats">
            {highlights.map((h) => (
              <div key={h.value} className="stat reveal">
                <dt>{h.value}</dt>
                <dd>{t(h.label, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              num={num()}
              title={d.home.work}
              sub={d.home.workSub}
              aside={
                <Link href={`/${lang}/case-studies`} className="text-link">
                  {d.cta.all} <span aria-hidden>→</span>
                </Link>
              }
            />
            <div className="case-grid">
              {cases.map((c, i) => (
                <CaseCard key={c.slug} c={c} lang={lang} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container">
          <SectionHead num={num()} title={d.home.strengths} />
          <ol className="focus-grid">
            {strengths.map((s, i) => (
              <li key={i} className="focus reveal">
                <span className="focus-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t(s.title, lang)}</h3>
                <p>{t(s.text, lang)}</p>
                <span className="focus-proof">{t(s.proof, lang)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead num={num()} title={d.home.insights} sub={t(inventories.source, lang)} />
          <div className="inv-grid">
            {inventories.items.map((i) => (
              <article key={i.kind.en} className="inv reveal">
                <p className="label">{t(i.kind, lang)}</p>
                <h3 className="h3">{t(i.headline, lang)}</h3>
                <p>{t(i.text, lang)}</p>
                <ul className="trait-list">
                  {tl(i.traits, lang).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split">
          <SectionHead num={num()} title={d.home.career} />
          <div className="split-body">
            <ol className="glance">
              {experience.map((e) => (
                <li key={e.id} className="reveal">
                  <span className="glance-when">{formatPeriod(e.roles[e.roles.length - 1].start, e.roles[0].end, d.resume.present, lang)}</span>
                  <span className="glance-what">
                    <strong>{t(e.roles[0].title, lang)}</strong>
                    <span> · {e.company}</span>
                  </span>
                </li>
              ))}
              {education.map((e) => (
                <li key={e.id} className="reveal">
                  <span className="glance-when">
                    {formatPeriod(e.end, e.end, "", lang).split(" — ")[0]}
                    {e.expected && ` (${d.resume.expected})`}
                  </span>
                  <span className="glance-what">
                    <strong>{t(e.degree, lang)}</strong>
                    <span> · {e.school.split(",")[0]}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href={`/${lang}/resume`} className="text-link reveal">
              {d.cta.resume} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
