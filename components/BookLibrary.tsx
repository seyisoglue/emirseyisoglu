"use client";

import { useState } from "react";
import { bookCategories, type Book } from "@/content/library";
import { getDict, t, tl, type Lang } from "@/lib/i18n";

const norm = (s: string) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function BookLibrary({ books, lang }: { books: Book[]; lang: Lang }) {
  const d = getDict(lang);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");

  if (!books.length) return <p className="empty-note">{d.books.empty}</p>;

  const cats = [...new Set(books.map((b) => b.category))];
  const shown = books.filter(
    (b) =>
      (cat === "all" || b.category === cat) &&
      (status === "all" || b.status === status) &&
      (!q.trim() || norm(`${b.title} ${b.author}`).includes(norm(q.trim())))
  );

  return (
    <div>
      <div className="filters" role="search">
        <label className="search">
          <span className="sr-only">{d.books.search}</span>
          <input type="search" placeholder={d.books.search} value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Category">
          <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
            {d.books.allCategories}
          </button>
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {t(bookCategories[c], lang)}
            </button>
          ))}
        </div>
        <label className="select">
          <span className="sr-only">{d.books.allStatus}</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">{d.books.allStatus}</option>
            {Object.entries(d.books.status).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      {shown.length ? (
        <div className="shelf">
          {shown.map((b) => {
            const takeaways = tl(b.takeaways, lang);
            const apply = tl(b.apply, lang);
            const review = t(b.review, lang);
            return (
              <details key={b.id} className="book reveal">
                <summary>
                  <span className="book-spine" aria-hidden />
                  <span className="book-main">
                    <span className="book-meta">
                      {t(bookCategories[b.category], lang)}
                      <span className={`status status-${b.status}`}>{d.books.status[b.status]}</span>
                      {b.draft && <span className="draft-badge">{d.draft}</span>}
                    </span>
                    <span className="book-title">{b.title}</span>
                    <span className="book-author">{b.author}</span>
                  </span>
                  <span className="book-toggle" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="book-body">
                  {takeaways.length > 0 && (
                    <div>
                      <h4>{d.books.takeaways}</h4>
                      <ul className="rule-list">
                        {takeaways.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {apply.length > 0 && (
                    <div>
                      <h4>{d.books.apply}</h4>
                      <ul className="rule-list">
                        {apply.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {review && (
                    <div>
                      <h4>{d.books.review}</h4>
                      <p className="book-review">{review}</p>
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      ) : (
        <p className="empty-note">{d.books.none}</p>
      )}
    </div>
  );
}
