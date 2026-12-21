import { education, educationWhy } from "@/content/career";
import { getDict, t, tl, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero, SectionHead, formatPeriod } from "@/components/ui";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/education", (d) => ({ title: d.education.title, lead: d.education.lead }));

export default async function EducationPage({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const items = visible(education);
  return (
    <>
      <PageHero eyebrow={d.nav.education} title={d.education.title} lead={d.education.lead} />
      <section className="section section-flush">
        <div className="container edu-list">
          {items.map((e, i) => {
            const blocks: [string, string[]][] = [
              [d.education.achievements, tl(e.achievements, lang)],
              [d.education.courses, tl(e.courses, lang)],
              [d.education.research, tl(e.research, lang)],
            ];
            const period = formatPeriod(e.start, e.end, d.experience.present, lang);
            return (
              <article key={e.id} className="edu reveal">
                <div className="edu-head">
                  <span className="edu-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="h2">{t(e.degree, lang)}</h2>
                    <p className="edu-meta">{[e.school, period, t(e.status, lang)].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                {blocks.some(([, l]) => l.length) && (
                  <div className="edu-blocks">
                    {blocks
                      .filter(([, l]) => l.length)
                      .map(([title, list]) => (
                        <div key={title}>
                          <h3 className="label">{title}</h3>
                          <ul className="rule-list">
                            {list.map((x, j) => (
                              <li key={j}>{x}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section className="section section-tint">
        <div className="container split">
          <SectionHead title={d.education.why} />
          <ol className="why-list">
            {tl(educationWhy, lang).map((p, i) => (
              <li key={i} className="reveal">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
