import Link from "next/link";
import { activities, certifications, education, experience, skills } from "@/content/career";
import { profile } from "@/content/profile";
import { getDict, t, tl } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { formatPeriod } from "@/components/ui";
import { IconDownload } from "@/components/icons";

export const generateMetadata = metaFor("/resume", (d) => ({ title: d.resume.title, lead: d.resume.lead }));

export default async function Resume({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const r = d.resume;
  const jump = [
    { id: "experience", label: r.experience },
    { id: "education", label: r.education },
    { id: "activities", label: r.activities },
    { id: "certifications", label: r.certifications },
    { id: "skills", label: r.skills },
  ];

  return (
    <>
      <header className="cv-hero">
        <div className="container cv-hero-inner">
          <h1 className="display reveal">{r.title}</h1>
          <nav className="cv-jump reveal" aria-label={r.title}>
            {jump.map((j) => (
              <a key={j.id} href={`#${j.id}`} className="pill">
                {j.label}
              </a>
            ))}
          </nav>
          {profile.cvUrl && (
            <a href={profile.cvUrl} className="btn btn-primary cv-download reveal" target="_blank" rel="noopener">
              <IconDownload /> {d.cta.cv} (PDF)
            </a>
          )}
        </div>
      </header>

      <div className="container cv">
        <section id="experience" className="cv-section" aria-labelledby="cv-exp">
          <h2 id="cv-exp" className="cv-heading">{r.experience}</h2>
          <div className="cv-body">
            {experience.map((e) => (
              <article key={e.id} className="cv-item reveal">
                <header className="cv-org">
                  <h3>{e.company}</h3>
                  <span>{e.location}</span>
                </header>
                {e.roles.map((role, i) => (
                  <div key={i} className="cv-role">
                    <div className="cv-role-head">
                      <h4>
                        {t(role.title, lang)}
                        {role.type && <span className="muted"> · {t(role.type, lang)}</span>}
                      </h4>
                      <span className="cv-date">{formatPeriod(role.start, role.end, r.present, lang)}</span>
                    </div>
                    {tl(role.points, lang).length > 0 && (
                      <ul className="rule-list">
                        {tl(role.points, lang).map((p, j) => (
                          <li key={j}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="cv-section" aria-labelledby="cv-edu">
          <h2 id="cv-edu" className="cv-heading">{r.education}</h2>
          <div className="cv-body">
            {education.map((e) => (
              <article key={e.id} className="cv-item reveal">
                <div className="cv-role-head">
                  <h3 className="cv-title">{t(e.degree, lang)}</h3>
                  <span className="cv-date">
                    {e.start ? formatPeriod(e.start, e.end, "", lang) : formatPeriod(e.end, e.end, "", lang).split(" — ")[0]}
                    {e.expected && ` (${r.expected})`}
                  </span>
                </div>
                <p className="cv-sub">{e.school}</p>
                <ul className="rule-list">
                  {tl(e.points, lang).map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
                {e.cases && (
                  <p className="cv-cases">
                    <span className="label">{r.cases}</span>
                    {e.cases.map((c) => (
                      <Link key={c.href} href={`/${lang}${c.href}`} className="text-link">
                        {c.label} <span aria-hidden>→</span>
                      </Link>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="activities" className="cv-section" aria-labelledby="cv-act">
          <h2 id="cv-act" className="cv-heading">{r.activities}</h2>
          <div className="cv-body">
            <ul className="rule-list reveal">
              {tl(activities, lang).map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="certifications" className="cv-section" aria-labelledby="cv-cert">
          <h2 id="cv-cert" className="cv-heading">{r.certifications}</h2>
          <div className="cv-body">
            <ul className="cert-list reveal">
              {certifications.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  <span>{[c.provider !== c.title ? c.provider : "", c.year].filter(Boolean).join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="cv-section" aria-labelledby="cv-skills">
          <h2 id="cv-skills" className="cv-heading">{r.skills}</h2>
          <div className="cv-body">
            <dl className="skills reveal">
              {skills.map((s) => (
                <div key={s.label.en}>
                  <dt>{t(s.label, lang)}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </>
  );
}
