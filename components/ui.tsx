import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div>
          {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
          <h1 className="display reveal">{title}</h1>
        </div>
        {lead && <p className="lead reveal">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ num, title, sub, aside }: { num?: string; title: string; sub?: string; aside?: ReactNode }) {
  return (
    <div className="section-head reveal">
      <div>
        {num && <span className="section-num">{num}</span>}
        <h2 className="h2">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {aside}
    </div>
  );
}

export function DraftBadge({ d }: { d: Dict }) {
  return (
    <span className="draft-badge" title={d.draftNote}>
      {d.draft}
    </span>
  );
}

export function List({ items, className = "rule-list" }: { items: string[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={className}>
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export function Monogram({ src, name, size = "lg" }: { src?: string; name: string; size?: "lg" | "sm" }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className={`portrait portrait-${size}`} />;
  }
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <div className={`portrait portrait-${size} portrait-empty`} role="img" aria-label={name}>
      <span>{initials}</span>
    </div>
  );
}

export function formatPeriod(start?: string, end?: string, present = "Present", lang = "en") {
  const fmt = (s: string) => {
    const [y, m] = s.split("-");
    if (!m) return y;
    const d = new Date(Number(y), Number(m) - 1, 1);
    return d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { month: "short", year: "numeric" });
  };
  if (!start) return "";
  return `${fmt(start)} — ${end ? fmt(end) : present}`;
}
