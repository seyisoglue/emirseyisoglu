import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "case-studies");

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  role?: string;
  period?: string;
  tags: string[];
  metrics: Metric[];
  order: number;
  draft: boolean;
  html: string;
};

function readFile(file: string): CaseStudy {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? "Untitled"),
    summary: String(data.summary ?? ""),
    role: data.role ? String(data.role) : undefined,
    period: data.period ? String(data.period) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    metrics: Array.isArray(data.metrics) ? (data.metrics as Metric[]) : [],
    order: typeof data.order === "number" ? data.order : 99,
    draft: data.draft === true,
    html: marked.parse(content, { async: false }) as string,
  };
}

/** Files starting with "_" (e.g. _template.md) are ignored. */
export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readFile)
    .sort((a, b) => a.order - b.order);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return getAllCaseStudies().filter((c) => !c.draft);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getPublishedCaseStudies().find((c) => c.slug === slug);
}
