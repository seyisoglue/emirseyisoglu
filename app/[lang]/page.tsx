import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { career, personality, values } from "@/content/inventories";
import { experience } from "@/content/career";
import { getCases } from "@/lib/cases";
import { getDict, isLang, t, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import { IconArrow, IconDownload, IconLinkedIn, IconMail, IconPin } from "@/components/icons";
import { InventoryVisual, ResumeVisual } from "@/components/HomeVisuals";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { ...pageMeta(lang, "", profile.name, t(profile.description, lang)), title: { absolute: profile.name } };
}

export default async function Home({ params }: P) {
  const { lang: l } = await params;
  if (!isLang(l)) notFound();
  const lang = l as Lang;
  const d = getDict(lang);
  const cases = getCases(lang);
  const role = experience[0]?.roles[0];
  const initials = profile.name.split(" ").map((p) => p[0]).join("");

  return (
    <section className="home">
      <div className="home-bg" aria-hidden />
      <div className="container">
        <header className="home-head reveal">
          <div className="home-id">
            <span className="avatar" aria-hidden>
              {initials}
            </span>
            <h1 className="home-name">{profile.name}</h1>
          </div>
          <p className="home-summary">{t(profile.summary, lang)}</p>
          <ul className="pills">
            {profile.linkedin && (
              <li>
                <a className="pill" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <IconLinkedIn />
                  <span>{profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
                </a>
              </li>
            )}
            {profile.email && (
              <li>
                <a className="pill" href={`mailto:${profile.email}`}>
                  <IconMail />
                  <span>{profile.email}</span>
                </a>
              </li>
            )}
            {profile.phone && (
              <li>
                <a className="pill" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                  <span>{profile.phone}</span>
                </a>
              </li>
            )}
            {t(profile.location, lang) && (
              <li>
                <span className="pill pill-static">
                  <IconPin />
                  <span>{t(profile.location, lang)}</span>
                </span>
              </li>
            )}
          </ul>
        </header>

        <div className="tiles">
          <Link href={`/${lang}/resume`} className="tile reveal">
            <div className="tile-visual" aria-hidden>
              <ResumeVisual />
            </div>
            <div className="tile-body">
              <span className="tile-n">01</span>
              <h2>{d.nav.resume}</h2>
              {role && (
                <p className="tile-meta">
                  {t(role.title, lang)} · {experience[0].company}
                </p>
              )}
            </div>
            <span className="tile-go">
              <IconArrow />
            </span>
          </Link>

          <Link href={`/${lang}/inventories`} className="tile reveal">
            <div className="tile-visual" aria-hidden>
              <InventoryVisual />
            </div>
            <div className="tile-body">
              <span className="tile-n">02</span>
              <h2>{d.nav.inventories}</h2>
              <p className="tile-meta">
                {[personality.title, values.title, career.title].map((x) => t(x, lang)).join(" · ")}
              </p>
            </div>
            <span className="tile-go">
              <IconArrow />
            </span>
          </Link>

          <Link href={`/${lang}/case-studies`} className="tile reveal">
            <div className="tile-visual tile-covers" aria-hidden>
              {cases.slice(0, 2).map(
                (c) =>
                  c.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={c.slug} src={c.cover} alt="" />
                  )
              )}
            </div>
            <div className="tile-body">
              <span className="tile-n">03</span>
              <h2>{d.nav.work}</h2>
              <p className="tile-meta">{cases.map((c) => c.title.split(":")[0].replace(" in the United Kingdom", " UK")).join(" · ")}</p>
            </div>
            <span className="tile-go">
              <IconArrow />
            </span>
          </Link>
        </div>

        {profile.cvUrl && (
          <p className="home-cv reveal">
            <a href={profile.cvUrl} target="_blank" rel="noopener">
              <IconDownload /> {d.cta.cv} (PDF)
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
