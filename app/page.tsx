import Link from "next/link";
import { site } from "@/content/site";
import { getAllCaseStudies } from "@/lib/case-studies";

export default function Home() {
  const studies = getAllCaseStudies();
  const contacts = [
    site.email && { label: site.email, href: `mailto:${site.email}`, kind: "Email" },
    site.linkedin && { label: "LinkedIn", href: site.linkedin, kind: "Profile" },
    site.cvUrl && { label: "Download CV", href: site.cvUrl, kind: "CV" },
  ].filter(Boolean) as { label: string; href: string; kind: string }[];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">
            {site.role}
            {site.location && <span className="dot">·</span>}
            {site.location}
          </p>
          <h1 className="hero-title">{site.headline}</h1>
          <p className="hero-intro">{site.intro}</p>

          <div className="looking">
            <span className="looking-label">Open to roles in</span>
            <ul className="pills">
              {site.lookingFor.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              See case studies
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>

          <dl className="stats">
            {site.highlights.map((h) => (
              <div key={h.label} className="stat">
                <dt>{h.value}</dt>
                <dd>{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">01</span>
            <h2>Selected work</h2>
            <p className="section-sub">Projects and case studies from the field.</p>
          </div>

          <div className="cards">
            {studies.map((c, i) =>
              c.draft ? (
                <article key={c.slug} className="card card-draft">
                  <span className="card-index">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                  <div className="card-foot">
                    <ul className="tags">
                      {c.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <span className="soon">Case study coming soon</span>
                  </div>
                </article>
              ) : (
                <Link key={c.slug} href={`/case-studies/${c.slug}`} className="card">
                  <span className="card-index">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                  {c.metrics.length > 0 && (
                    <div className="card-metrics">
                      {c.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="card-foot">
                    <ul className="tags">
                      {c.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <span className="arrow" aria-hidden>
                      →
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section section-alt">
        <div className="wrap about-grid">
          <div className="section-head">
            <span className="section-num">02</span>
            <h2>About</h2>
          </div>
          <div className="about-text">
            {site.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="wrap">
          <div className="caps">
            {site.capabilities.map((c) => (
              <div key={c.title} className="cap">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">03</span>
            <h2>Experience &amp; education</h2>
          </div>

          <div className="timeline">
            {site.experience.map((e, i) => (
              <div key={i} className="tl-item">
                <div className="tl-meta">{e.period}</div>
                <div>
                  <h3>
                    {e.role}
                    {e.org && <span className="muted"> · {e.org}</span>}
                  </h3>
                  <ul className="tl-points">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {site.education.map((e, i) => (
              <div key={`edu-${i}`} className="tl-item">
                <div className="tl-meta">{e.period}</div>
                <div>
                  <h3>
                    {e.degree}
                    {e.school && <span className="muted"> · {e.school}</span>}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="wrap">
          <span className="section-num light">04</span>
          <h2 className="contact-title">Let&apos;s talk about growth.</h2>
          <p className="contact-sub">
            I&apos;m looking for my next challenge in {site.lookingFor.join(", ").replace(/, ([^,]*)$/, " or $1")}.
          </p>
          {contacts.length > 0 && (
            <div className="contact-links">
              {contacts.map((c) => (
                <a key={c.href} href={c.href} className="contact-link" target={c.kind === "Email" ? undefined : "_blank"} rel="noreferrer">
                  <span className="muted">{c.kind}</span>
                  <span>{c.label} ↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
