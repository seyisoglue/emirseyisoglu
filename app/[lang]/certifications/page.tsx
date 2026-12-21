import { certifications } from "@/content/library";
import { getDict, tl, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { DraftBadge, PageHero, formatPeriod } from "@/components/ui";

export const generateMetadata = metaFor("/certifications", (d) => ({ title: d.certs.title, lead: d.certs.lead }));

export default async function Certs({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const items = visible(certifications).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow={d.nav.certifications} title={d.certs.title} lead={d.certs.lead} />
      <section className="section section-flush">
        <div className="container">
          {items.length === 0 && <p className="empty-note">{d.certs.empty}</p>}
          <ol className="cert-list">
            {items.map((c) => {
              const outcomes = tl(c.outcomes, lang);
              return (
                <li key={c.id} className="cert reveal">
                  <div className="cert-date">{formatPeriod(c.date, c.date, "", lang).split(" — ")[0]}</div>
                  <div className="cert-main">
                    <p className="label">
                      {c.provider} {c.draft && <DraftBadge d={d} />}
                    </p>
                    <h2 className="h3">{c.title}</h2>
                    {outcomes.length > 0 && (
                      <>
                        <h3 className="sr-only">{d.certs.outcomes}</h3>
                        <ul className="rule-list">
                          {outcomes.map((o, i) => (
                            <li key={i}>{o}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                  <div className="cert-links">
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-link">
                        {d.certs.verify} ↗
                      </a>
                    )}
                    {c.file && (
                      <a href={c.file} download className="text-link">
                        PDF ↓
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
