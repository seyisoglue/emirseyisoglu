"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDict, type Dict, type Lang } from "@/lib/i18n";

type Item = { key: string; path: string; label: string };

export default function Header({
  lang,
  name,
  items,
  primary,
}: {
  lang: Lang;
  name: string;
  items: Item[];
  primary: string[];
}) {
  const d = getDict(lang);
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Lang = lang === "en" ? "tr" : "en";
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);
  const isActive = (p: string) => pathname === `/${lang}${p}` || pathname.startsWith(`/${lang}${p}/`);
  const contact = items.find((i) => i.key === "contact");

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href={`/${lang}`} className="wordmark" aria-label={name}>
          <span className="wordmark-mark" aria-hidden>
            ES
          </span>
          <span className="wordmark-name">{name}</span>
        </Link>

        <nav className="primary-nav" aria-label="Primary">
          {items
            .filter((i) => primary.includes(i.key))
            .map((i) => (
              <Link key={i.key} href={`/${lang}${i.path}`} aria-current={isActive(i.path) ? "page" : undefined}>
                {i.label}
              </Link>
            ))}
        </nav>

        <div className="header-tools">
          <Link href={switchHref} className="tool lang-switch" hrefLang={other} lang={other} aria-label={d.langSwitchLabel}>
            {other.toUpperCase()}
          </Link>
          <ThemeToggle d={d} />
          {contact && (
            <Link href={`/${lang}${contact.path}`} className="tool tool-cta">
              {contact.label}
            </Link>
          )}
          <button
            type="button"
            className="tool menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-lines" aria-hidden />
            <span className="menu-label">{open ? d.nav.close : d.nav.menu}</span>
          </button>
        </div>
      </div>

      <div id="site-menu" className={`site-menu${open ? " is-open" : ""}`} hidden={!open}>
        <div className="container menu-inner">
          <ol className="menu-list">
            <li>
              <Link href={`/${lang}`} aria-current={pathname === `/${lang}` ? "page" : undefined}>
                <span className="menu-num">00</span>
                {d.nav.home}
              </Link>
            </li>
            {items.map((i, idx) => (
              <li key={i.key}>
                <Link href={`/${lang}${i.path}`} aria-current={isActive(i.path) ? "page" : undefined}>
                  <span className="menu-num">{String(idx + 1).padStart(2, "0")}</span>
                  {i.label}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </header>
  );
}

function ThemeToggle({ d }: { d: Dict }) {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as "light" | "dark") || "light");
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };
  return (
    <button type="button" className="tool theme-toggle" onClick={toggle} aria-label={next === "dark" ? d.theme.dark : d.theme.light} title={next === "dark" ? d.theme.dark : d.theme.light}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
