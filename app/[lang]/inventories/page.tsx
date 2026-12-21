import { inventoryMeta, personality, values, career } from "@/content/inventories";
import { getDict, t } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { Bars, Card, Hexagon, StyleDiamond, ValueCompass, chartText } from "@/components/InventoryCharts";

export const generateMetadata = metaFor("/inventories", (d) => ({ title: d.inventories.title, lead: d.inventories.lead }));

export default async function Inventories({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const l = chartText[lang];
  const sections = [
    { id: "personality", n: "01", data: personality },
    { id: "values", n: "02", data: values },
    { id: "career", n: "03", data: career },
  ];

  return (
    <div className="inv-page">
      <header className="inv-hero">
        <div className="container">
          <p className="eyebrow reveal">{t(inventoryMeta.source, lang)}</p>
          <h1 className="display reveal">{d.inventories.title}</h1>
          <nav className="inv-jump reveal" aria-label={d.inventories.title}>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="pill">
                <span className="inv-jump-n">{s.n}</span> {t(s.data.title, lang)}
                <span className="inv-jump-h">{t(s.data.headline, lang)}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="container">
        {/* PERSONALITY */}
        <section id="personality" className="inv-block">
          <div className="inv-intro reveal">
            <span className="inv-n">01</span>
            <h2 className="h2">{t(personality.title, lang)}</h2>
            <p className="inv-headline">{t(personality.headline, lang)}</p>
            <p>{t(personality.summary, lang)}</p>
          </div>
          <div className="inv-viz">
            <Card title={l.style} className="viz-wide">
              <StyleDiamond lang={lang} />
            </Card>
            <Card title={l.traits} className="viz-wide">
              <Bars items={personality.traits} lang={lang} />
            </Card>
          </div>
        </section>

        {/* VALUES */}
        <section id="values" className="inv-block">
          <div className="inv-intro reveal">
            <span className="inv-n">02</span>
            <h2 className="h2">{t(values.title, lang)}</h2>
            <p className="inv-headline">{t(values.headline, lang)}</p>
            <p>{t(values.summary, lang)}</p>
          </div>
          <div className="inv-viz inv-viz-2">
            <Card title={l.scores}>
              <Bars items={values.scores} lang={lang} bandOf />
              <ul className="band-legend">
                <li className="band-high">{l.high}</li>
                <li className="band-mid">{l.mid}</li>
                <li className="band-low">{l.low}</li>
              </ul>
            </Card>
            <Card title={l.compass}>
              <ValueCompass lang={lang} />
            </Card>
          </div>
        </section>

        {/* CAREER */}
        <section id="career" className="inv-block">
          <div className="inv-intro reveal">
            <span className="inv-n">03</span>
            <h2 className="h2">{t(career.title, lang)}</h2>
            <p className="inv-headline">
              <span className="code-badges">
                {career.code.map((c) => (
                  <b key={c}>{c}</b>
                ))}
              </span>
            </p>
            <p>{t(career.summary, lang)}</p>
          </div>
          <div className="inv-viz inv-viz-2">
            <Card title={l.hex}>
              <Hexagon lang={lang} />
            </Card>
            <Card title={l.interests}>
              <Bars items={career.interests} lang={lang} />
            </Card>
            <Card title={l.fields} className="viz-wide">
              <ol className="fields">
                {career.fields.map((f, i) => (
                  <li key={f.label.en}>
                    <span className="fields-n">{i + 1}</span>
                    <span className="fields-name">{t(f.label, lang)}</span>
                    <span className="fields-tag">{l.verySimilar}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </section>

        <p className="caveat">{t(inventoryMeta.caveat, lang)}</p>
      </div>
    </div>
  );
}
