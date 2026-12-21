import { getCases } from "@/lib/cases";
import { getDict } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";
import CaseLibrary from "@/components/CaseLibrary";
import ContactBand from "@/components/ContactBand";

export const generateMetadata = metaFor("/case-studies", (d) => ({ title: d.cases.title, lead: d.cases.lead }));

export default async function CasesPage({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow={d.nav.caseStudies} title={d.cases.title} lead={d.cases.lead} />
      <section className="section section-flush">
        <div className="container">
          <CaseLibrary cases={getCases(lang)} lang={lang} />
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
