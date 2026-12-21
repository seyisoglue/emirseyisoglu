import type { Frameworks, Level } from "@/lib/cases";
import type { Lang } from "@/lib/i18n";

const L = {
  en: {
    swot: "SWOT Analysis",
    strengths: "Strengths",
    weaknesses: "Weaknesses",
    opportunities: "Opportunities",
    threats: "Threats",
    internal: "Internal",
    external: "External",
    pestle: "PESTLE Analysis",
    political: "Political",
    economic: "Economic",
    social: "Social",
    technological: "Technological",
    legal: "Legal",
    environmental: "Environmental",
    stp: "Segmentation · Targeting · Positioning",
    segments: "Segments",
    targeting: "Targeting",
    positioning: "Positioning",
    target: "Target",
    fourP: "Marketing Mix (4P)",
    mix: "Decision canvas",
    product: "Product",
    price: "Price",
    place: "Place",
    promotion: "Promotion",
    porter: "Porter's Five Forces",
    rivalry: "Competitive rivalry",
    newEntrants: "Threat of new entrants",
    substitutes: "Threat of substitutes",
    buyerPower: "Buyer power",
    supplierPower: "Supplier power",
    high: "High",
    medium: "Medium",
    low: "Low",
  },
  tr: {
    swot: "SWOT Analizi",
    strengths: "Güçlü yönler",
    weaknesses: "Zayıf yönler",
    opportunities: "Fırsatlar",
    threats: "Tehditler",
    internal: "İç",
    external: "Dış",
    pestle: "PESTLE Analizi",
    political: "Politik",
    economic: "Ekonomik",
    social: "Sosyal",
    technological: "Teknolojik",
    legal: "Yasal",
    environmental: "Çevresel",
    stp: "Segmentasyon · Hedefleme · Konumlandırma",
    segments: "Segmentler",
    targeting: "Hedefleme",
    positioning: "Konumlandırma",
    target: "Hedef",
    fourP: "Pazarlama Karması (4P)",
    mix: "Karar tablosu",
    product: "Ürün",
    price: "Fiyat",
    place: "Dağıtım",
    promotion: "Tutundurma",
    porter: "Porter'ın Beş Gücü",
    rivalry: "Rekabetin yoğunluğu",
    newEntrants: "Yeni girenlerin tehdidi",
    substitutes: "İkame ürün tehdidi",
    buyerPower: "Alıcıların gücü",
    supplierPower: "Tedarikçilerin gücü",
    high: "Yüksek",
    medium: "Orta",
    low: "Düşük",
  },
};

type K = keyof (typeof L)["en"];

function Items({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

function Frame({ title, code, children }: { title: string; code: string; children: React.ReactNode }) {
  return (
    <figure className={`fw fw-${code} reveal`}>
      <figcaption className="fw-head">
        <span className="fw-code">{code.toUpperCase()}</span>
        <span className="fw-title">{title}</span>
      </figcaption>
      {children}
    </figure>
  );
}

export default function Framework({ name, data, lang }: { name: keyof Frameworks; data: Frameworks; lang: Lang }) {
  const l = (k: K) => L[lang][k];

  if (name === "swot" && data.swot) {
    const s = data.swot;
    const keys = (["strengths", "weaknesses", "opportunities", "threats"] as const).filter((k) => s[k]?.length);
    const full = keys.length === 4;
    const title = full ? l("swot") : keys.length === 2 && !s.strengths && !s.weaknesses ? `SWOT — ${l("external")}` : l("swot");
    return (
      <Frame title={title} code="swot">
        <div className="swot">
          {full && <span className="swot-axis swot-axis-top">{l("internal")}</span>}
          {full && <span className="swot-axis swot-axis-bottom">{l("external")}</span>}
          {keys.map((k) => (
            <div key={k} className={`swot-cell swot-${k}`}>
              <h4>
                <span className="swot-letter">{k[0].toUpperCase()}</span>
                {l(k)}
              </h4>
              <Items items={s[k]} />
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  if (name === "pestle" && data.pestle) {
    const keys = ["political", "economic", "social", "technological", "legal", "environmental"] as const;
    return (
      <Frame title={l("pestle")} code="pestle">
        <div className="pestle">
          {keys
            .filter((k) => data.pestle![k]?.length)
            .map((k) => (
              <div key={k} className="pestle-col">
                <span className="pestle-letter" aria-hidden>
                  {k[0].toUpperCase()}
                </span>
                <h4>{l(k)}</h4>
                <Items items={data.pestle![k]} />
              </div>
            ))}
        </div>
      </Frame>
    );
  }

  if (name === "stp" && data.stp) {
    const s = data.stp;
    return (
      <Frame title={l("stp")} code="stp">
        <div className="stp">
          <div className="stp-step">
            <span className="stp-n">S</span>
            <h4>{l("segments")}</h4>
            <ul className="stp-segments">
              {s.segments.map((seg) => (
                <li key={seg.name} className={seg.target ? "is-target" : undefined}>
                  <strong>
                    {seg.name}
                    {seg.target && <em className="stp-flag">{l("target")}</em>}
                  </strong>
                  <span>{seg.description}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="stp-step">
            <span className="stp-n">T</span>
            <h4>{l("targeting")}</h4>
            <p>{s.targeting}</p>
          </div>
          <div className="stp-step stp-pos">
            <span className="stp-n">P</span>
            <h4>{l("positioning")}</h4>
            <blockquote>{s.positioning}</blockquote>
          </div>
        </div>
      </Frame>
    );
  }

  if (name === "fourP" && data.fourP) {
    const keys = (["product", "price", "place", "promotion"] as const).filter((k) => data.fourP![k]?.length);
    return (
      <Frame title={keys.length === 4 ? l("fourP") : l("mix")} code="4p">
        <div className="fourp" style={{ ["--cols" as string]: keys.length }}>
          {keys.map((k) => (
            <div key={k} className="fourp-cell">
              <h4>{l(k)}</h4>
              <Items items={data.fourP![k]} />
            </div>
          ))}
        </div>
      </Frame>
    );
  }

  if (name === "porter" && data.porter) {
    const p = data.porter;
    const Force = ({ k, pos }: { k: keyof typeof p; pos: string }) => {
      const f = p[k];
      if (!f) return <div className={`porter-cell porter-${pos} is-empty`} />;
      return (
        <div className={`porter-cell porter-${pos}`}>
          <h4>{l(k as K)}</h4>
          <LevelMeter level={f.level} label={l(f.level as K)} />
          <Items items={f.notes} />
        </div>
      );
    };
    return (
      <Frame title={l("porter")} code="porter">
        <div className="porter">
          <Force k="newEntrants" pos="top" />
          <Force k="supplierPower" pos="left" />
          <Force k="rivalry" pos="center" />
          <Force k="buyerPower" pos="right" />
          <Force k="substitutes" pos="bottom" />
        </div>
      </Frame>
    );
  }

  return null;
}

function LevelMeter({ level, label }: { level: Level; label: string }) {
  const n = level === "high" ? 3 : level === "medium" ? 2 : 1;
  return (
    <div className="level" aria-label={label}>
      <span className="level-dots" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? "on" : undefined} />
        ))}
      </span>
      <span className="level-label">{label}</span>
    </div>
  );
}
