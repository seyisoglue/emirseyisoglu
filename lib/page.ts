import { notFound } from "next/navigation";
import { getDict, isLang, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";

export type P = { params: Promise<{ lang: string }> };

export async function resolveLang(params: P["params"]): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

/** Metadata helper for simple pages. */
export function metaFor(path: string, pick: (d: ReturnType<typeof getDict>) => { title: string; lead: string }) {
  return async ({ params }: P) => {
    const { lang } = await params;
    if (!isLang(lang)) return {};
    const { title, lead } = pick(getDict(lang));
    return pageMeta(lang, path, title, lead);
  };
}
