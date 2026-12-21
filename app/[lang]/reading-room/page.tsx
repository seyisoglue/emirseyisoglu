import { books } from "@/content/library";
import { getDict, visible } from "@/lib/i18n";
import { metaFor, resolveLang, type P } from "@/lib/page";
import { PageHero } from "@/components/ui";
import BookLibrary from "@/components/BookLibrary";

export const generateMetadata = metaFor("/reading-room", (d) => ({ title: d.books.title, lead: d.books.lead }));

export default async function ReadingRoom({ params }: P) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow={d.nav.readingRoom} title={d.books.title} lead={d.books.lead} />
      <section className="section section-flush">
        <div className="container">
          <BookLibrary books={visible(books)} lang={lang} />
        </div>
      </section>
    </>
  );
}
