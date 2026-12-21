import { experience } from "@/content/career";
import { profile } from "@/content/profile";
import { getDict, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/experience", (d) => ({ title: d.experience.title, lead: d.experience.lead }));

export default async function ExperiencePage({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow={d.nav.experience} title={d.experience.title} lead={d.experience.lead}>
        {profile.cvUrl && (
          <a href={profile.cvUrl} className="btn btn-ghost page-hero-action" download>
            {d.contact.download}
          </a>
        )}
      </PageHero>
      <section className="section section-flush">
        <div className="container">
          <ExperienceTimeline items={visible(experience)} lang={lang} />
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
