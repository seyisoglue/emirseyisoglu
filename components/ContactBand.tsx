import Link from "next/link";
import { profile } from "@/content/profile";
import { getDict, tl, type Lang } from "@/lib/i18n";

export default function ContactBand({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  return (
    <section className="contact-band">
      <div className="container contact-band-inner">
        <div>
          <p className="eyebrow">{d.home.openTo}</p>
          <ul className="open-to">
            {tl(profile.openTo, lang).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display-sm">{d.home.contactTitle}</h2>
          <div className="hero-actions">
            <Link href={`/${lang}/contact`} className="btn btn-gold">
              {d.cta.contact}
            </Link>
            {profile.linkedin && (
              <a href={profile.linkedin} className="btn btn-ghost-light" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
