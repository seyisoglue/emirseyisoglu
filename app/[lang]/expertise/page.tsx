import Link from "next/link";
import { capabilities, education, experience } from "@/content/career";
import { certifications } from "@/content/library";
import { getCases } from "@/lib/cases";
import { getDict, t, tl, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/expertise", (d) => ({ title: d.expertise.title, lead: d.expertise.lead }));

export default async function ExpertisePage({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const cases = getCases(lang);
  const xp = visible(experience);
  const edu = visible(education);
  const certs = visible(certifications);

  const link = (type: string, id: string): { href: string; label: string } | null => {
    if (type === "experience") {
      const e = xp.find((x) => x.id === id);
      return e ? { href: `/${lang}/experience`, label: [t(e.position, lang), e.company].filter(Boolean).join(" · ") } : null;
    }
    if (type === "education") {
      const e = edu.find((x) => x.id === id);
      return e ? { href: `/${lang}/education`, label: [t(e.degree, lang), e.school].filter(Boolean).join(" · ") } : null;
    }
    if (type === "case") {
      const c = cases.find((x) => x.slug === id);
      return c ? { href: `/${lang}/case-studies/${c.slug}`, label: c.title } : null;
    }
    const c = certs.find((x) => x.id === id);
    return c ? { href: `/${lang}/certifications`, label: c.title } : null;
  };

  return (
    <>
      <PageHero eyebrow={d.nav.expertise} title={d.expertise.title} lead={d.expertise.lead}>
        <p className="legend page-hero-action">
          <span className="status-mark applied">{d.expertise.applied}</span>
          <span className="status-mark developing">{d.expertise.developing}</span>
        </p>
      </PageHero>
      <section className="section section-flush">
        <div className="container cap-list">
          {capabilities.map((c, i) => {
            const ev = c.evidence.map((e) => ({ ...e, l: link(e.type, e.id) })).filter((e) => e.l);
            return (
              <article key={c.id} id={c.id} className="cap reveal">
                <span className="cap-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="cap-main">
                  <h2 className="h3">{t(c.title, lang)}</h2>
                  <p>{t(c.description, lang)}</p>
                  <ul className="tag-list">
                    {tl(c.skills, lang).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="cap-evidence">
                  <span className={`status-mark ${c.status}`}>{c.status === "applied" ? d.expertise.applied : d.expertise.developing}</span>
                  {ev.length > 0 && (
                    <>
                      <h3 className="label">{d.expertise.evidence}</h3>
                      <ul>
                        {ev.map((e, j) => (
                          <li key={j}>
                            <Link href={e.l!.href}>{e.l!.label}</Link>
                            <span>{t(e.note, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
