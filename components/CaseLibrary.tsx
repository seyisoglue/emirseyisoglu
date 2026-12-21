import Link from "next/link";
import type { CaseMeta } from "@/lib/cases";
import { getDict, type Lang } from "@/lib/i18n";

export function CaseCard({ c, lang, index }: { c: CaseMeta; lang: Lang; index: number }) {
  const d = getDict(lang);
  return (
    <Link href={`/${lang}/case-studies/${c.slug}`} className="case-card reveal">
      {c.cover && (
        <div className="case-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.cover} alt="" loading="lazy" />
        </div>
      )}
      <div className="case-card-body">
        <div className="case-card-top">
          <span className="case-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="type-tag">{d.cases.types[c.type]}</span>
        </div>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <div className="case-card-foot">
          <span className="case-cat">{[c.category, c.date].filter(Boolean).join(" · ")}</span>
          <span className="case-read">
            {d.cta.readCase} <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function CaseLibrary({ cases, lang }: { cases: CaseMeta[]; lang: Lang }) {
  const d = getDict(lang);
  if (!cases.length) return <p className="empty-note">{d.cases.empty}</p>;
  return (
    <div className="case-grid">
      {cases.map((c, i) => (
        <CaseCard key={c.slug} c={c} lang={lang} index={i} />
      ))}
    </div>
  );
}
