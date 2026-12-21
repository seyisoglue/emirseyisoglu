import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudy, getPublishedCaseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCaseStudies().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return c ? { title: c.title, description: c.summary } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  return (
    <article className="cs">
      <div className="wrap cs-wrap">
        <Link href="/#work" className="back">
          ← All work
        </Link>
        <ul className="tags">
          {c.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h1 className="cs-title">{c.title}</h1>
        <p className="cs-summary">{c.summary}</p>

        {(c.role || c.period) && (
          <dl className="cs-meta">
            {c.role && (
              <div>
                <dt>Role</dt>
                <dd>{c.role}</dd>
              </div>
            )}
            {c.period && (
              <div>
                <dt>When</dt>
                <dd>{c.period}</dd>
              </div>
            )}
          </dl>
        )}

        {c.metrics.length > 0 && (
          <dl className="stats cs-stats">
            {c.metrics.map((m) => (
              <div key={m.label} className="stat">
                <dt>{m.value}</dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="prose" dangerouslySetInnerHTML={{ __html: c.html }} />

        <div className="cs-end">
          <Link href="/#work" className="btn btn-ghost">
            ← Back to all work
          </Link>
          <Link href="/#contact" className="btn btn-primary">
            Get in touch
          </Link>
        </div>
      </div>
    </article>
  );
}
