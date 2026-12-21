import { profile } from "@/content/profile";
import { SHOW_DRAFTS, getDict, t } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export const generateMetadata = metaFor("/contact", (d) => ({ title: d.contact.title, lead: d.contact.lead }));

export default async function Contact({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const canForm = !!(profile.formEndpoint || profile.email);
  return (
    <>
      <PageHero eyebrow={d.nav.contact} title={t(profile.tagline, lang)} lead={d.contact.lead} />
      <section className="section section-flush">
        <div className="container contact-layout">
          <div className="contact-form-wrap reveal">
            {canForm ? (
              <ContactForm lang={lang} endpoint={profile.formEndpoint} email={profile.email} />
            ) : (
              SHOW_DRAFTS && (
                <p className="empty-note">
                  {lang === "tr"
                    ? "Önizleme notu: Formun çalışması için content/profile.ts dosyasında e-posta veya formEndpoint tanımla."
                    : "Preview note: set an email or formEndpoint in content/profile.ts to enable the form."}
                </p>
              )
            )}
          </div>
          <aside className="contact-aside reveal">
            {(profile.email || profile.linkedin) && (
              <div>
                <h2 className="label">{d.contact.direct}</h2>
                <ul className="contact-direct">
                  {profile.email && (
                    <li>
                      <span>{d.contact.email}</span>
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </li>
                  )}
                  {profile.linkedin && (
                    <li>
                      <span>LinkedIn</span>
                      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                        {profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")} ↗
                      </a>
                    </li>
                  )}
                  {t(profile.location, lang) && (
                    <li>
                      <span>{lang === "tr" ? "Konum" : "Location"}</span>
                      <p>{t(profile.location, lang)}</p>
                    </li>
                  )}
                </ul>
              </div>
            )}
            {profile.cvUrl && (
              <div>
                <h2 className="label">{d.contact.resume}</h2>
                <a href={profile.cvUrl} className="btn btn-ghost" download>
                  {d.contact.download} ↓
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
