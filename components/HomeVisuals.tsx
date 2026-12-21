import { career } from "@/content/inventories";
import { education, experience } from "@/content/career";

/* Representative illustrations for the three home tiles (pure SVG, data-driven). */

export function ResumeVisual() {
  const rows = [
    { year: experience[0].roles[experience[0].roles.length - 1].start.slice(0, 4), text: experience[0].company },
    { year: experience[1].roles[0].start.slice(0, 4), text: experience[1].company },
    { year: education[0].start?.slice(0, 4) ?? "", text: "MBA" },
    { year: education[1].end.slice(0, 4), text: "B.Sc. Mechanical Eng." },
  ].sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <svg viewBox="0 0 400 260" className="hv" aria-hidden>
      <g transform="rotate(-4 200 140)">
        <rect x="96" y="26" width="208" height="250" rx="10" className="hv-paper-back" />
      </g>
      <rect x="96" y="20" width="208" height="250" rx="10" className="hv-paper" />
      <circle cx="126" cy="50" r="12" className="hv-gold" />
      <text x="126" y="54" textAnchor="middle" className="hv-ini">ES</text>
      <rect x="146" y="42" width="96" height="7" rx="3.5" className="hv-ink" />
      <rect x="146" y="54" width="64" height="5" rx="2.5" className="hv-soft" />
      <line x1="114" y1="76" x2="286" y2="76" className="hv-rule" />
      <line x1="122" y1="96" x2="122" y2={96 + (rows.length - 1) * 38} className="hv-rail" />
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0 ${96 + i * 38})`}>
          <circle cx="122" cy="0" r="4.5" className={i === 0 ? "hv-gold" : "hv-dot"} />
          <text x="136" y="-3" className="hv-year">{r.year}</text>
          <text x="136" y="11" className="hv-text">{r.text}</text>
        </g>
      ))}
    </svg>
  );
}

export function InventoryVisual() {
  const c = { x: 150, y: 130 };
  const R = 82;
  const order = ["R", "I", "A", "S", "E", "C"];
  const ang = (i: number) => -Math.PI / 2 + (i * Math.PI) / 3;
  const p = (i: number, r: number) => [c.x + Math.cos(ang(i)) * r, c.y + Math.sin(ang(i)) * r];
  const data = order.map((k) => career.riasec.find((x) => x.key === k)!);
  const ring = (f: number) => order.map((_, i) => p(i, R * f).join(",")).join(" ");
  const shape = data.map((d, i) => p(i, (R * d.score) / 100).join(",")).join(" ");
  const bars = career.interests.slice(0, 4);
  return (
    <svg viewBox="0 0 400 260" className="hv" aria-hidden>
      {[0.33, 0.66, 1].map((f) => (
        <polygon key={f} points={ring(f)} className="hv-grid" />
      ))}
      {order.map((_, i) => {
        const [x, y] = p(i, R);
        return <line key={i} x1={c.x} y1={c.y} x2={x} y2={y} className="hv-grid" />;
      })}
      <polygon points={shape} className="hv-shape" />
      {data.map((d, i) => {
        const [x, y] = p(i, (R * d.score) / 100);
        const [lx, ly] = p(i, R + 16);
        const on = career.code.includes(d.key);
        return (
          <g key={d.key}>
            <circle cx={x} cy={y} r={on ? 4.5 : 3} className={on ? "hv-gold" : "hv-dot"} />
            <text x={lx} y={ly + 4} textAnchor="middle" className={on ? "hv-key is-on" : "hv-key"}>{d.key}</text>
          </g>
        );
      })}
      {bars.map((b, i) => (
        <g key={b.label.en} transform={`translate(262 ${86 + i * 26})`}>
          <rect x="0" y="0" width="100" height="6" rx="3" className="hv-track" />
          <rect x="0" y="0" width={b.score} height="6" rx="3" className="hv-gold" />
        </g>
      ))}
    </svg>
  );
}
