import { inventories } from "@/content/profile";
import { getDict, t } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";

export const generateMetadata = metaFor("/inventories", (d) => ({ title: d.inventories.title, lead: d.inventories.lead }));

export default async function Inventories({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow={t(inventories.source, lang)} title={d.inventories.title} lead={d.inventories.lead} />
      <div className="container cv">
        {inventories.items.map((inv) => (
          <section key={inv.id} className="cv-section" aria-labelledby={`inv-${inv.id}`}>
            <h2 id={`inv-${inv.id}`} className="cv-heading">
              {t(inv.title, lang)}
            </h2>
            <div className="cv-body">
              <p>{t(inv.summary, lang)}</p>
              <ul className="scores">
                {inv.scores.map((s) => (
                  <li key={s.label.en}>
                    <span className="score-label">{t(s.label, lang)}</span>
                    <span className="score-value">{s.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        <p className="caveat">{t(inventories.caveat, lang)}</p>
      </div>
    </>
  );
}
