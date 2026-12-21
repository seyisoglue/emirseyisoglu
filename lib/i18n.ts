export const locales = ["en", "tr"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export function isLang(x: string): x is Lang {
  return (locales as readonly string[]).includes(x);
}

/** Bilingual text. Turkish is optional; English is used when it is missing. */
export type L = { en: string; tr?: string };
export type LList = { en: string[]; tr?: string[] };

export function t(v: L | string | undefined, lang: Lang): string {
  if (v === undefined) return "";
  if (typeof v === "string") return v;
  return (lang === "tr" && v.tr) || v.en;
}
export function tl(v: LList | undefined, lang: Lang): string[] {
  if (!v) return [];
  return (lang === "tr" && v.tr?.length ? v.tr : v.en) ?? [];
}

/** Drafts are visible in `next dev`, or anywhere SHOW_DRAFTS=1 is set (e.g. Vercel Preview). */
export const SHOW_DRAFTS =
  process.env.SHOW_DRAFTS === "1" || process.env.NODE_ENV === "development";

export function visible<T extends { draft?: boolean }>(items: T[]): T[] {
  return SHOW_DRAFTS ? items : items.filter((i) => !i.draft);
}

const dict = {
  en: {
    nav: { home: "Home", work: "Work", about: "About", resume: "Résumé", contact: "Contact", menu: "Menu", close: "Close" },
    theme: { light: "Switch to light mode", dark: "Switch to dark mode" },
    langSwitchLabel: "Sayfayı Türkçe görüntüle",
    skip: "Skip to content",
    enOnly: "This case study is available in English.",
    cta: { work: "Explore My Work", resume: "View Résumé", cv: "Download CV", contact: "Get in touch", all: "All work", readCase: "Read case study" },
    home: {
      highlights: "In numbers",
      work: "Selected work",
      workSub: "Strategy cases from my MBA — each with the analysis, the decision and how I would measure it.",
      strengths: "What I bring",
      insights: "How I work",
      career: "Career",
      goals: "Where I’m heading",
    },
    about: { title: "About", lead: "An engineer by training, a commercial operator by experience, and a strategist in the making." },
    resume: {
      title: "Résumé",
      lead: "Experience, education and the skills behind them.",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications & programmes",
      activities: "Leadership & activities",
      skills: "Skills & languages",
      present: "Present",
      expected: "expected",
      cases: "Case studies",
    },
    cases: {
      title: "Work",
      lead: "Strategy and marketing case studies. Each is labelled by type, so academic exercises are never mistaken for client work.",
      empty: "Case studies will be published here soon.",
      onThisPage: "On this page",
      sources: "Sources & References",
      downloads: "Downloads",
      frameworks: "Frameworks",
      back: "All work",
      role: "My role",
      context: "Context",
      company: "Company",
      film: "Brand film",
      types: {
        "real-company": "Real company",
        academic: "Academic case",
        personal: "Personal project",
        hypothetical: "Hypothetical",
      } as Record<string, string>,
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk.",
      sub: "I’m looking for roles in trade marketing, key account management and business development.",
      email: "Email",
    },
    footer: { rights: "All rights reserved." },
  },
  tr: {
    nav: { home: "Ana Sayfa", work: "Çalışmalar", about: "Hakkımda", resume: "Özgeçmiş", contact: "İletişim", menu: "Menü", close: "Kapat" },
    theme: { light: "Açık temaya geç", dark: "Koyu temaya geç" },
    langSwitchLabel: "View this page in English",
    skip: "İçeriğe geç",
    enOnly: "Bu vaka çalışması İngilizce olarak sunulmaktadır.",
    cta: { work: "Çalışmalarımı İncele", resume: "Özgeçmişi Gör", cv: "CV'yi indir", contact: "İletişime geç", all: "Tüm çalışmalar", readCase: "Vakayı oku" },
    home: {
      highlights: "Rakamlarla",
      work: "Seçilmiş çalışmalar",
      workSub: "MBA'den strateji vakaları — her birinde analiz, karar ve sonucu nasıl ölçeceğim.",
      strengths: "Neler katıyorum",
      insights: "Nasıl çalışırım",
      career: "Kariyer",
      goals: "Hedeflerim",
    },
    about: { title: "Hakkımda", lead: "Eğitimiyle mühendis, deneyimiyle ticari operasyon insanı, yönelimiyle stratejist." },
    resume: {
      title: "Özgeçmiş",
      lead: "Deneyim, eğitim ve bunların arkasındaki beceriler.",
      experience: "Deneyim",
      education: "Eğitim",
      certifications: "Sertifikalar ve programlar",
      activities: "Liderlik ve etkinlikler",
      skills: "Beceriler ve diller",
      present: "Günümüz",
      expected: "beklenen",
      cases: "Vaka çalışmaları",
    },
    cases: {
      title: "Çalışmalar",
      lead: "Strateji ve pazarlama vaka çalışmaları. Her vaka türüyle etiketlenir; akademik çalışmalar müşteri işiyle karıştırılmaz.",
      empty: "Vaka çalışmaları yakında burada yayımlanacak.",
      onThisPage: "Bu sayfada",
      sources: "Kaynaklar ve Referanslar",
      downloads: "İndirilebilir dosyalar",
      frameworks: "Çerçeveler",
      back: "Tüm çalışmalar",
      role: "Rolüm",
      context: "Bağlam",
      company: "Şirket",
      film: "Marka filmi",
      types: {
        "real-company": "Gerçek şirket",
        academic: "Akademik vaka",
        personal: "Kişisel proje",
        hypothetical: "Hipotetik",
      } as Record<string, string>,
    },
    contact: {
      eyebrow: "İletişim",
      title: "Konuşalım.",
      sub: "Trade marketing, kilit müşteri yönetimi ve iş geliştirme alanlarında pozisyonlarla ilgileniyorum.",
      email: "E-posta",
    },
    footer: { rights: "Tüm hakları saklıdır." },
  },
};

export type Dict = (typeof dict)["en"];
export function getDict(lang: Lang): Dict {
  return dict[lang] as Dict;
}

export const routes = [
  { key: "work", path: "/case-studies" },
  { key: "about", path: "/about" },
  { key: "resume", path: "/resume" },
] as const;
