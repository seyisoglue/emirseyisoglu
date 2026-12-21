"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getDict, type Lang } from "@/lib/i18n";

type Item = { key: string; path: string; label: string };

export default function Header({ lang, name, items }: { lang: Lang; name: string; items: Item[] }) {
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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const other: Lang = lang === "en" ? "tr" : "en";
  const switchHref = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);
  const isActive = (p: string) => pathname === `/${lang}${p}` || pathname.startsWith(`/${lang}${p}/`);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-inner">
        <Link href={`/${lang}`} className="wordmark">
          <span className="wordmark-mark" aria-hidden>
            ES
          </span>
          <span className="wordmark-name">{name}</span>
        </Link>

        <nav id="site-nav" className="primary-nav" aria-label="Primary">
          {items.map((i) => (
            <Link key={i.key} href={`/${lang}${i.path}`} aria-current={isActive(i.path) ? "page" : undefined}>
              {i.label}
            </Link>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            {d.nav.contact}
          </a>
        </nav>

        <div className="header-tools">
          <Link href={switchHref} className="tool" hrefLang={other} lang={other} aria-label={d.langSwitchLabel}>
            {other.toUpperCase()}
          </Link>
          <ThemeToggle lang={lang} />
          <button type="button" className="tool menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
            {open ? d.nav.close : d.nav.menu}
          </button>
        </div>
      </div>
    </header>
  );
}

function ThemeToggle({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as "light" | "dark") || "light");
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  const label = next === "dark" ? d.theme.dark : d.theme.light;
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };
  return (
    <button type="button" className="tool theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
