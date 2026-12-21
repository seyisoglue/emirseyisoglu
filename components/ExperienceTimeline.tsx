"use client";

import { useState } from "react";
import { competencyLabels, type Experience } from "@/content/career";
import { getDict, t, tl, type Lang } from "@/lib/i18n";
import { formatPeriod } from "@/components/ui";

export default function ExperienceTimeline({ items, lang }: { items: Experience[]; lang: Lang }) {
  const d = getDict(lang);
  const [filter, setFilter] = useState("all");
  const used = [...new Set(items.flatMap((e) => e.competencies))];
  const shown = items.filter((e) => filter === "all" || e.competencies.includes(filter));

  return (
    <div>
      {used.length > 1 && (
        <div className="filters">
          <div className="chips" role="group" aria-label={d.experience.competencies}>
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              {d.experience.all}
            </button>
            {used.map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {t(competencyLabels[c], lang)}
              </button>
            ))}
          </div>
        </div>
      )}

      {shown.length === 0 && <p className="empty-note">{d.experience.none}</p>}

      <ol className="xp-timeline">
        {shown.map((e) => {
          const period = formatPeriod(e.start, e.end, d.experience.present, lang);
          const blocks: [string, string[]][] = [
            [d.experience.responsibilities, tl(e.responsibilities, lang)],
            [d.experience.projects, tl(e.projects, lang)],
            [d.experience.results, tl(e.results, lang)],
          ];
          return (
            <li key={e.id} className="xp reveal">
              <div className="xp-rail">
                <span className="xp-dot" aria-hidden />
                {period && <span className="xp-period">{period}</span>}
              </div>
              <article className="xp-body">
                <header>
                  <h3 className="h3">{t(e.position, lang)}</h3>
                  {(e.company || e.location) && (
                    <p className="xp-company">
                      {e.company}
                      {e.company && t(e.location, lang) && " · "}
                      {t(e.location, lang)}
                    </p>
                  )}
                  {e.summary && <p className="xp-summary">{t(e.summary, lang)}</p>}
                </header>
                <div className="xp-grid">
                  {blocks
                    .filter(([, list]) => list.length)
                    .map(([title, list]) => (
                      <div key={title}>
                        <h4 className="label">{title}</h4>
                        <ul className="rule-list">
                          {list.map((x, i) => (
                            <li key={i}>{x}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  {e.tools.length > 0 && (
                    <div>
                      <h4 className="label">{d.experience.tools}</h4>
                      <ul className="tag-list">
                        {e.tools.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div>
                    <h4 className="label">{d.experience.competencies}</h4>
                    <ul className="tag-list">
                      {e.competencies.map((c) => (
                        <li key={c}>
                          <button type="button" onClick={() => setFilter(c)} aria-pressed={filter === c}>
                            {t(competencyLabels[c], lang)}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
