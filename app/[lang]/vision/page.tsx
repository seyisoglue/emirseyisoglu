import { profile, vision } from "@/content/profile";
import { getDict, t, tl } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero, SectionHead } from "@/components/ui";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/vision", (d) => ({ title: d.vision.title, lead: d.vision.lead }));

export default async function Vision({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow={d.nav.vision} title={d.vision.title} lead={d.vision.lead} />
      <section className="section section-flush">
        <div className="container">
          <ol className="horizons">
            {vision.horizons.map((h, i) => (
              <li key={h.key} className="horizon reveal">
                <div className="horizon-top">
                  <span className="horizon-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label">
                    {d.vision.horizons[h.key]} · {t(h.span, lang)}
                  </span>
                </div>
                <h2 className="h3">{t(h.title, lang)}</h2>
                <ul className="rule-list">
                  {tl(h.points, lang).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="manifesto">
        <div className="container">
          <SectionHead title={d.vision.manifesto} />
          <p className="manifesto-motto reveal">{t(profile.tagline, lang)}</p>
          <ol className="manifesto-list">
            {vision.manifesto.map((m, i) => (
              <li key={i} className="reveal">
                <span className="manifesto-n">{["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][i]}</span>
                <h3>{t(m.title, lang)}</h3>
                <p>{t(m.body, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
