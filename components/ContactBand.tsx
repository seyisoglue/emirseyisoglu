import { profile } from "@/content/profile";
import { getDict, type Lang } from "@/lib/i18n";

export default function ContactBand({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const links = [
    profile.email && { label: d.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    profile.linkedin && { label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin, external: true },
    profile.cvUrl && { label: "CV", value: d.cta.cv + " (PDF)", href: profile.cvUrl, external: true },
  ].filter(Boolean) as { label: string; value: string; href: string; external?: boolean }[];

  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="container contact-band-inner">
        <div>
          <p className="eyebrow">{d.contact.eyebrow}</p>
          <h2 id="contact-title" className="display-sm">
            {d.contact.title}
          </h2>
          <p className="contact-sub">{d.contact.sub}</p>
        </div>
        <ul className="contact-links">
          {links.map((l) => (
            <li key={l.href}>
              <span>{l.label}</span>
              <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {l.value} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
