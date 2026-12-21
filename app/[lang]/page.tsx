import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, inventories } from "@/content/profile";
import { capabilities, experience, education } from "@/content/career";
import { getCases } from "@/lib/cases";
import { getDict, isLang, t, tl, visible, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import { DraftBadge, Monogram, SectionHead, formatPeriod } from "@/components/ui";
import { CaseCard } from "@/components/CaseLibrary";
import ContactBand from "@/components/ContactBand";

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

  const cases = getCases(lang);
  const featured = (cases.filter((c) => c.featured).length ? cases.filter((c) => c.featured) : cases).slice(0, 3);
  const inv = visible(inventories);
  const xp = visible(experience);
  const edu = visible(education);
  const resumeHref = profile.cvUrl || `/${lang}/experience`;
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      {/* HERO */}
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
              <a href={resumeHref} className="btn btn-ghost" {...(profile.cvUrl ? { target: "_blank", rel: "noopener" } : {})}>
                {d.cta.resume}
              </a>
            </div>
          </div>
          <aside className="hero-side reveal">
            <Monogram src={profile.portrait} name={profile.name} />
            <dl className="now-next">
              <div>
                <dt>{d.home.now}</dt>
                <dd>{t(profile.now, lang)}</dd>
              </div>
              <div>
                <dt>{d.home.next}</dt>
                <dd>{t(profile.next, lang)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* PROFILE */}
      <section className="section">
        <div className="container split">
          <SectionHead num={num()} title={d.home.profile} />
          <div className="split-body">
            <p className="pull reveal">{t(profile.taglineAlt, lang)}</p>
            {tl(profile.profileShort, lang).map((p, i) => (
              <p key={i} className="body-lg reveal">
                {p}
              </p>
            ))}
            <Link href={`/${lang}/about`} className="text-link reveal">
              {d.nav.about} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="section section-tint">
        <div className="container">
          <SectionHead
            num={num()}
            title={d.home.focus}
            aside={
              <Link href={`/${lang}/expertise`} className="text-link">
                {d.cta.all} <span aria-hidden>→</span>
              </Link>
            }
          />
          <ol className="focus-grid">
            {capabilities.map((c, i) => (
              <li key={c.id} className="focus reveal">
                <span className="focus-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t(c.title, lang)}</h3>
                <p>{t(c.description, lang)}</p>
                <span className={`status-mark ${c.status}`}>{c.status === "applied" ? d.expertise.applied : d.expertise.developing}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INVENTORIES */}
      {inv.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead num={num()} title={d.home.insights} sub={d.home.insightsSub} />
            <div className="inv-grid">
              {inv.map((i) => (
                <article key={i.id} className="inv reveal">
                  <p className="label">
                    {t(i.kind, lang)}
                    {i.draft && <DraftBadge d={d} />}
                  </p>
                  <h3 className="h3">{i.name}</h3>
                  {(i.provider || i.date) && <p className="muted small">{[i.provider, i.date].filter(Boolean).join(" · ")}</p>}
                  <p>{t(i.summary, lang)}</p>
                  <ul className="trait-list">
                    {tl(i.traits, lang).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  {i.atWork && <p className="muted">{t(i.atWork, lang)}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CASES */}
      {featured.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              num={num()}
              title={d.home.selected}
              aside={
                <Link href={`/${lang}/case-studies`} className="text-link">
                  {d.cta.all} <span aria-hidden>→</span>
                </Link>
              }
            />
            <div className="case-grid">
              {featured.map((c, i) => (
                <CaseCard key={c.slug} c={c} lang={lang} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CAREER */}
      <section className="section section-tint">
        <div className="container split">
          <SectionHead num={num()} title={d.home.career} />
          <div className="split-body">
            <ol className="glance">
              {xp.map((e) => (
                <li key={e.id} className="reveal">
                  <span className="glance-when">{formatPeriod(e.start, e.end, d.experience.present, lang) || d.nav.experience}</span>
                  <span className="glance-what">
                    <strong>{t(e.position, lang)}</strong>
                    {e.company && <span> · {e.company}</span>}
                  </span>
                </li>
              ))}
              {edu.map((e) => (
                <li key={e.id} className="reveal">
                  <span className="glance-when">{t(e.status, lang) || (e.end ?? d.nav.education)}</span>
                  <span className="glance-what">
                    <strong>{t(e.degree, lang)}</strong>
                    {e.school && <span> · {e.school}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <div className="inline-links reveal">
              <Link href={`/${lang}/experience`} className="text-link">
                {d.nav.experience} <span aria-hidden>→</span>
              </Link>
              <Link href={`/${lang}/education`} className="text-link">
                {d.nav.education} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactBand lang={lang} />
    </>
  );
}
