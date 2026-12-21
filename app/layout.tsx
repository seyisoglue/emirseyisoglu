import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description: site.intro,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.intro,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <header className="nav">
          <div className="wrap nav-inner">
            <Link href="/" className="brand">
              {site.name}
            </Link>
            <nav className="nav-links">
              <Link href="/#work">Work</Link>
              <Link href="/#about">About</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#contact" className="nav-cta">
                Contact
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap footer-inner">
            <span>
              © {year} {site.name}
            </span>
            <span className="muted">{site.role}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
