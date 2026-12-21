import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { career, personality, values } from "@/content/inventories";
import { experience } from "@/content/career";
import { getCases } from "@/lib/cases";
import { getDict, isLang, t, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import { IconArrow, IconDownload, IconLinkedIn, IconMail, IconPin } from "@/components/icons";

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
  const topScores = [personality.traits[0], values.scores[0], career.interests[0]];
  const initials = profile.name.split(" ").map((p) => p[0]).join("");

  return (
    <section className="home">
      <div className="home-bg" aria-hidden />
      <div className="container">
        <header className="home-head reveal">
          <span className="avatar" aria-hidden>
            {initials}
          </span>
          <h1 className="home-name">{profile.name}</h1>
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

        <div className="bento">
          <Link href={`/${lang}/case-studies`} className="tile tile-work reveal">
            <div className="tile-top">
              <span className="tile-n">01</span>
              <span className="tile-go">
                <IconArrow />
              </span>
            </div>
            <div className="tile-covers" aria-hidden>
              {cases.slice(0, 2).map(
                (c) =>
                  c.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={c.slug} src={c.cover} alt="" />
                  )
              )}
            </div>
            <div className="tile-foot">
              <h2>{d.nav.work}</h2>
              <ul className="tile-list">
                {cases.slice(0, 3).map((c) => (
                  <li key={c.slug}>{c.title.split(":")[0]}</li>
                ))}
              </ul>
            </div>
          </Link>

          <Link href={`/${lang}/resume`} className="tile tile-resume reveal">
            <div className="tile-top">
              <span className="tile-n">02</span>
              <span className="tile-go">
                <IconArrow />
              </span>
            </div>
            <div className="tile-foot">
              <h2>{d.nav.resume}</h2>
              {role && (
                <p className="tile-meta">
                  {t(role.title, lang)}
                  <br />
                  <span>{experience[0].company}</span>
                </p>
              )}
            </div>
          </Link>

          <Link href={`/${lang}/inventories`} className="tile tile-inv reveal">
            <div className="tile-top">
              <span className="tile-n">03</span>
              <span className="tile-go">
                <IconArrow />
              </span>
            </div>
            <div className="tile-foot">
              <h2>{d.nav.inventories}</h2>
              <ul className="mini-scores">
                {topScores.map((s) => (
                  <li key={s.label.en}>
                    <span>{t(s.label, lang)}</span>
                    <span className="mini-bar">
                      <i style={{ width: `${s.score}%` }} />
                    </span>
                    <b>{s.score}</b>
                  </li>
                ))}
              </ul>
            </div>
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
