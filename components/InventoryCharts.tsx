import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { career, personality, values, type Band } from "@/content/inventories";

const T = {
  en: {
    style: "Behaviour style · professional life",
    task: "Task",
    people: "People",
    assertive: "Assertive",
    measured: "Measured",
    traits: "Personality traits",
    scores: "Value scores",
    high: "Clear priority",
    mid: "Around average",
    low: "Lower priority",
    compass: "Value compass",
    conservation: "Conservation",
    openness: "Openness to change",
    transcendence: "Self-transcendence",
    enhancement: "Self-enhancement",
    hex: "Interest profile (RIASEC)",
    interests: "Eight interest areas",
    fields: "Closest occupational fields",
    verySimilar: "Very similar",
  },
  tr: {
    style: "Davranış stili · profesyonel iş yaşamı",
    task: "Görev",
    people: "İnsan",
    assertive: "Atılgan",
    measured: "Ölçülü",
    traits: "Kişilik özellikleri",
    scores: "Değer puanları",
    high: "Belirgin öncelik",
    mid: "Ortalama civarı",
    low: "Düşük öncelik",
    compass: "Değer pusulası",
    conservation: "Koruma ve süreklilik",
    openness: "Değişime açıklık",
    transcendence: "Başkalarını gözetme",
    enhancement: "Kendini güçlendirme",
    hex: "İlgi profili (RIASEC)",
    interests: "Sekiz ilgi alanı",
    fields: "En yakın meslek alanları",
    verySimilar: "Çok benzer",
  },
};

const styleColor: Record<string, string> = {
  directing: "var(--c-red)",
  influencing: "var(--c-yellow)",
  supporting: "var(--c-green)",
  detailed: "var(--c-blue)",
};

/* ── Shared ─────────────────────────────────────────────────────────── */
export function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={`viz ${className} reveal`}>
      <figcaption className="viz-title">{title}</figcaption>
      {children}
    </figure>
  );
}

export function Bars({ items, lang, bandOf }: { items: { label: { en: string; tr?: string }; score: number; band?: Band }[]; lang: Lang; bandOf?: boolean }) {
  return (
    <ul className="bars">
      {items.map((it) => (
        <li key={it.label.en} className={bandOf && it.band ? `band-${it.band}` : undefined}>
          <span className="bars-label">{t(it.label, lang)}</span>
          <span className="bars-track" aria-hidden>
            <i style={{ width: `${it.score}%` }} />
          </span>
          <span className="bars-value">{it.score}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Personality: behaviour-style diamond ───────────────────────────── */
export function StyleDiamond({ lang }: { lang: Lang }) {
  const l = T[lang];
  const S = 300;
  const c = S / 2;
  const R = 150;
  // diagonals: directing ↖, influencing ↗, supporting ↘, detailed ↙
  const dir: Record<string, [number, number]> = {
    directing: [-1, -1],
    influencing: [1, -1],
    supporting: [1, 1],
    detailed: [-1, 1],
  };
  const k = Math.SQRT1_2;
  const pt = (key: string, v: number) => {
    const [dx, dy] = dir[key];
    return [c + dx * k * R * (v / 100), c + dy * k * R * (v / 100)];
  };
  const poly = personality.styles.map((s) => pt(s.key, s.score).join(",")).join(" ");
  const rings = [25, 50, 75, 100];
  const top = [...personality.styles].sort((a, b) => b.score - a.score)[0];

  return (
    <div className="diamond">
      <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={personality.styles.map((s) => `${t(s.label, lang)} ${s.score}`).join(", ")}>
        {rings.map((r) => {
          const d = (k * R * r) / 100;
          return <rect key={r} x={c - d} y={c - d} width={d * 2} height={d * 2} className="viz-grid" />;
        })}
        <line x1={c - k * R} y1={c} x2={c + k * R} y2={c} className="viz-axis" />
        <line x1={c} y1={c - k * R} x2={c} y2={c + k * R} className="viz-axis" />
        <text x={c} y={c - k * R - 10} textAnchor="middle" className="viz-axis-label">
          {l.assertive.toUpperCase()}
        </text>
        <text x={c} y={c + k * R + 20} textAnchor="middle" className="viz-axis-label">
          {l.measured.toUpperCase()}
        </text>
        <text x={c - k * R - 8} y={c + 4} textAnchor="end" className="viz-axis-label">
          {l.task.toUpperCase()}
        </text>
        <text x={c + k * R + 8} y={c + 4} textAnchor="start" className="viz-axis-label">
          {l.people.toUpperCase()}
        </text>
        <polygon points={poly} className="viz-shape" />
        {personality.styles.map((s) => {
          const [x, y] = pt(s.key, s.score);
          return <circle key={s.key} cx={x} cy={y} r={s.key === top.key ? 6 : 4.5} style={{ fill: styleColor[s.key] }} className="viz-dot" />;
        })}
      </svg>
      <ul className="style-legend">
        {personality.styles.map((s) => (
          <li key={s.key} className={s.key === top.key ? "is-top" : undefined}>
            <i style={{ background: styleColor[s.key] }} aria-hidden />
            <span>
              <b>{t(s.label, lang)}</b>
              <small>{t(s.sub, lang)}</small>
            </span>
            <em>{s.score}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Values: Schwartz compass ───────────────────────────────────────── */
export function ValueCompass({ lang }: { lang: Lang }) {
  const l = T[lang];
  const v = values.compass;
  const S = 300;
  const c = S / 2;
  const R = 110;
  // x: conservation (−) ↔ openness (+); y: self-enhancement (−, up) ↔ self-transcendence (+, down)
  const scale = 20; // ±20 points reaches the edge
  const x = c + Math.max(-1, Math.min(1, (v.openness - v.conservation) / scale)) * R;
  const y = c + Math.max(-1, Math.min(1, (v.selfTranscendence - v.selfEnhancement) / scale)) * R;
  return (
    <div className="compass">
      <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`${l.compass}: ${l.transcendence}, ${l.openness}`}>
        <circle cx={c} cy={c} r={R} className="viz-grid" />
        <circle cx={c} cy={c} r={R * 0.5} className="viz-grid" />
        <line x1={c - R} y1={c} x2={c + R} y2={c} className="viz-axis" />
        <line x1={c} y1={c - R} x2={c} y2={c + R} className="viz-axis" />
        <text x={c} y={c - R - 12} textAnchor="middle" className="viz-axis-label">{l.enhancement.toUpperCase()}</text>
        <text x={c} y={c + R + 22} textAnchor="middle" className="viz-axis-label is-strong">{l.transcendence.toUpperCase()}</text>
        <text x={14} y={c - 8} className="viz-axis-label">{l.conservation.toUpperCase()}</text>
        <text x={S - 14} y={c - 8} textAnchor="end" className="viz-axis-label">{l.openness.toUpperCase()}</text>
        <circle cx={x} cy={y} r={16} className="viz-halo" />
        <circle cx={x} cy={y} r={7} className="viz-marker" />
      </svg>
    </div>
  );
}

/* ── Career: RIASEC hexagon ─────────────────────────────────────────── */
export function Hexagon({ lang }: { lang: Lang }) {
  const S = 320;
  const c = S / 2;
  const R = 112;
  // order around the hexagon, starting at the top: R, I, A, S, E, C
  const order = ["R", "I", "A", "S", "E", "C"];
  const angle = (i: number) => -Math.PI / 2 + (i * Math.PI) / 3;
  const pos = (i: number, r: number) => [c + Math.cos(angle(i)) * r, c + Math.sin(angle(i)) * r];
  const data = order.map((k) => career.riasec.find((r) => r.key === k)!);
  const poly = data.map((d, i) => pos(i, (R * d.score) / 100).join(",")).join(" ");
  const ring = (f: number) => order.map((_, i) => pos(i, R * f).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="hex" role="img" aria-label={data.map((d) => `${t(d.label, lang)} ${d.score}`).join(", ")}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={ring(f)} className="viz-grid" />
      ))}
      {order.map((_, i) => {
        const [x, y] = pos(i, R);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} className="viz-axis" />;
      })}
      <polygon points={poly} className="viz-shape" />
      {data.map((d, i) => {
        const [x, y] = pos(i, (R * d.score) / 100);
        const [lx, ly] = pos(i, R + 30);
        const inCode = career.code.includes(d.key);
        return (
          <g key={d.key}>
            <circle cx={x} cy={y} r={inCode ? 5.5 : 4} className={inCode ? "viz-dot-accent" : "viz-dot-muted"} />
            <text x={lx} y={ly - 4} textAnchor="middle" className={`hex-key${inCode ? " is-code" : ""}`}>
              {d.key} {d.score}
            </text>
            <text x={lx} y={ly + 11} textAnchor="middle" className="hex-name">
              {t(d.label, lang)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export { T as chartText };
