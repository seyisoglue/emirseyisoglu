import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { SHOW_DRAFTS, type Lang } from "@/lib/i18n";

const ROOT = path.join(process.cwd(), "content", "case-studies");

export type CaseType = "real-company" | "academic" | "personal" | "hypothetical";
export const caseTypes: CaseType[] = ["real-company", "academic", "personal", "hypothetical"];

export type Level = "high" | "medium" | "low";
export type PorterForce = { level: Level; notes: string[] };
export type Frameworks = {
  swot?: Partial<Record<"strengths" | "weaknesses" | "opportunities" | "threats", string[]>>;
  pestle?: Partial<Record<"political" | "economic" | "social" | "technological" | "legal" | "environmental", string[]>>;
  stp?: { segments: { name: string; description: string; target?: boolean }[]; targeting: string; positioning: string };
  fourP?: Partial<Record<"product" | "price" | "place" | "promotion", string[]>>;
  porter?: Partial<Record<"rivalry" | "newEntrants" | "substitutes" | "buyerPower" | "supplierPower", PorterForce>>;
};
export type Source = { title: string; url?: string; publisher?: string; year?: string | number };
export type Media = { src: string; caption?: string; wide?: boolean };
export type Video = { src: string; poster?: string; caption?: string };
export type Download = { label: string; href: string };

export type CaseMeta = {
  slug: string;
  title: string;
  summary: string;
  type: CaseType;
  category: string;
  company?: string;
  context?: string;
  role?: string;
  date?: string;
  cover?: string;
  tags: string[];
  order: number;
  featured: boolean;
  draft: boolean;
  frameworkNames: string[];
  fallback: boolean; // requested language missing → English shown
};

export type Part =
  | { kind: "html"; html: string }
  | { kind: "framework"; name: keyof Frameworks }
  | { kind: "video" }
  | { kind: "gallery" };
export type CaseFull = CaseMeta & {
  disclaimer?: string;
  video?: Video;
  gallery: Media[];
  downloads: Download[];
  parts: Part[];
  toc: { id: string; text: string }[];
  frameworks: Frameworks;
  sources: Source[];
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function fileFor(slug: string, lang: Lang): { file: string; fallback: boolean } | null {
  const own = path.join(ROOT, lang, `${slug}.md`);
  if (fs.existsSync(own)) return { file: own, fallback: false };
  const en = path.join(ROOT, "en", `${slug}.md`);
  if (fs.existsSync(en)) return { file: en, fallback: lang !== "en" };
  return null;
}

function allSlugs(): string[] {
  const set = new Set<string>();
  for (const l of ["en", "tr"]) {
    const dir = path.join(ROOT, l);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) if (f.endsWith(".md") && !f.startsWith("_")) set.add(f.replace(/\.md$/, ""));
  }
  return [...set];
}

function load(slug: string, lang: Lang): CaseFull | null {
  const found = fileFor(slug, lang) ?? fileFor(slug, lang === "en" ? "tr" : "en");
  if (!found) return null;
  const { data, content } = matter(fs.readFileSync(/*turbopackIgnore: true*/ found.file, "utf8"));
  const frameworks = (data.frameworks ?? {}) as Frameworks;

  const toc: { id: string; text: string }[] = [];
  let html = marked.parse(content, { async: false }) as string;
  html = html.replace(/<h2>(.*?)<\/h2>/g, (_m, inner: string) => {
    const id = slugify(inner);
    toc.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"') });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

  const parts: Part[] = [];
  const re = /<!--\s*(framework|media):(\w+)\s*-->/g;
  let last = 0;
  let m: RegExpExecArray | null;
  const used: string[] = [];
  while ((m = re.exec(html))) {
    parts.push({ kind: "html", html: html.slice(last, m.index) });
    if (m[1] === "media") {
      if (m[2] === "video" && data.video) parts.push({ kind: "video" });
      if (m[2] === "gallery" && Array.isArray(data.gallery) && data.gallery.length) parts.push({ kind: "gallery" });
    } else {
      const name = m[2] as keyof Frameworks;
      if (frameworks[name]) {
        parts.push({ kind: "framework", name });
        used.push(name);
      }
    }
    last = m.index + m[0].length;
  }
  parts.push({ kind: "html", html: html.slice(last) });
  // Frameworks defined but not placed in the text are appended at the end of the analysis.
  for (const k of Object.keys(frameworks) as (keyof Frameworks)[]) {
    if (!used.includes(k)) parts.push({ kind: "framework", name: k });
  }

  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    type: (caseTypes.includes(data.type) ? data.type : "personal") as CaseType,
    category: String(data.category ?? "Strategy"),
    company: data.company ? String(data.company) : undefined,
    context: data.context ? String(data.context) : undefined,
    role: data.role ? String(data.role) : undefined,
    date: data.date ? String(data.date) : undefined,
    cover: data.cover ? String(data.cover) : undefined,
    disclaimer: data.disclaimer ? String(data.disclaimer) : undefined,
    video: data.video as Video | undefined,
    gallery: Array.isArray(data.gallery) ? (data.gallery as Media[]) : [],
    downloads: Array.isArray(data.downloads) ? (data.downloads as Download[]) : [],
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    order: typeof data.order === "number" ? data.order : 99,
    featured: data.featured === true,
    draft: data.draft === true,
    frameworkNames: Object.keys(frameworks),
    fallback: found.fallback || (lang === "tr" && found.file.includes(`${path.sep}en${path.sep}`)),
    parts,
    toc,
    frameworks,
    sources: Array.isArray(data.sources) ? (data.sources as Source[]) : [],
  };
}

export function getCases(lang: Lang): CaseMeta[] {
  return allSlugs()
    .map((s) => load(s, lang))
    .filter((c): c is CaseFull => !!c && (SHOW_DRAFTS || !c.draft))
    .sort((a, b) => a.order - b.order)
    .map(({ parts, toc, frameworks, sources, disclaimer, video, gallery, downloads, ...meta }) => meta);
}

export function getCase(slug: string, lang: Lang): CaseFull | null {
  const c = load(slug, lang);
  if (!c || (!SHOW_DRAFTS && c.draft)) return null;
  return c;
}

export function getCaseSlugs(): string[] {
  return allSlugs().filter((s) => {
    const c = load(s, "en");
    return c && (SHOW_DRAFTS || !c.draft);
  });
}
