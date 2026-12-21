"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CaseMeta } from "@/lib/cases";
import { getDict, type Lang } from "@/lib/i18n";

const norm = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function CaseCard({ c, lang, index }: { c: CaseMeta; lang: Lang; index: number }) {
  const d = getDict(lang);
  return (
    <Link href={`/${lang}/case-studies/${c.slug}`} className="case-card reveal">
      <div className="case-card-top">
        <span className="case-index">{String(index + 1).padStart(2, "0")}</span>
        <span className={`type-tag type-${c.type}`}>{d.cases.types[c.type]}</span>
      </div>
      <h3>{c.title}</h3>
      <p>{c.summary}</p>
      <div className="case-card-foot">
        <span className="case-cat">
          {c.category}
          {c.date && ` · ${c.date}`}
        </span>
        <span className="case-read">
          {d.cta.readCase} <span aria-hidden>→</span>
        </span>
      </div>
      {c.draft && <span className="draft-badge case-draft">{d.draft}</span>}
    </Link>
  );
}

export default function CaseLibrary({ cases, lang }: { cases: CaseMeta[]; lang: Lang }) {
  const d = getDict(lang);
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [cat, setCat] = useState("all");

  const types = useMemo(() => [...new Set(cases.map((c) => c.type))], [cases]);
  const cats = useMemo(() => [...new Set(cases.map((c) => c.category))].sort(), [cases]);

  const shown = cases.filter((c) => {
    if (type !== "all" && c.type !== type) return false;
    if (cat !== "all" && c.category !== cat) return false;
    if (!q.trim()) return true;
    const hay = norm([c.title, c.summary, c.category, c.company ?? "", ...c.tags, ...c.frameworkNames].join(" "));
    return norm(q).split(/\s+/).every((w) => hay.includes(w));
  });

  if (!cases.length) return <p className="empty-note">{d.cases.empty}</p>;

  return (
    <div>
      <div className="filters" role="search">
        <label className="search">
          <span className="sr-only">{d.cases.search}</span>
          <input type="search" placeholder={d.cases.search} value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Type">
          <button type="button" aria-pressed={type === "all"} onClick={() => setType("all")}>
            {d.cases.allTypes}
          </button>
          {types.map((tp) => (
            <button key={tp} type="button" aria-pressed={type === tp} onClick={() => setType(tp)}>
              {d.cases.types[tp]}
            </button>
          ))}
        </div>
        {cats.length > 1 && (
          <label className="select">
            <span className="sr-only">{d.cases.allCategories}</span>
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="all">{d.cases.allCategories}</option>
              {cats.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <p className="result-count" aria-live="polite">
        {d.cases.results(shown.length)}
      </p>
      {shown.length ? (
        <div className="case-grid">
          {shown.map((c, i) => (
            <CaseCard key={c.slug} c={c} lang={lang} index={i} />
          ))}
        </div>
      ) : (
        <p className="empty-note">{d.cases.none}</p>
      )}
    </div>
  );
}
