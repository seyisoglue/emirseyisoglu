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
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      education: "Education",
      expertise: "Expertise",
      caseStudies: "Case Studies",
      readingRoom: "Reading Room",
      certifications: "Certifications",
      vision: "Vision",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
      more: "More",
    },
    theme: { light: "Switch to light mode", dark: "Switch to dark mode" },
    langSwitch: "Türkçe",
    langSwitchLabel: "Sayfayı Türkçe görüntüle",
    skip: "Skip to content",
    draft: "Draft",
    draftNote: "Visible only in preview mode — hidden on the live site until completed.",
    enOnly: "This content is currently available in English only.",
    cta: { work: "Explore My Work", resume: "View Résumé", contact: "Get in touch", all: "View all", readCase: "Read case study" },
    home: {
      profile: "Profile",
      focus: "Areas of focus",
      insights: "Profile insights",
      insightsSub: "What validated assessments say about how I work.",
      selected: "Selected case studies",
      career: "Career at a glance",
      contactTitle: "Let's build something meaningful.",
      openTo: "Currently open to",
      now: "Now",
      next: "Next",
    },
    about: {
      title: "About",
      lead: "An engineer by training, a commercial operator by experience, and a strategist in the making.",
    },
    experience: {
      title: "Experience",
      lead: "A career timeline — filter by capability to see where each skill was built.",
      all: "All",
      responsibilities: "Responsibilities",
      tools: "Tools",
      projects: "Projects",
      results: "Measurable results",
      competencies: "Capabilities built",
      present: "Present",
      none: "No entries match this filter.",
    },
    education: {
      title: "Education",
      lead: "An interdisciplinary foundation: engineering rigour meets management thinking.",
      why: "Why the combination matters",
      achievements: "Achievements",
      courses: "Relevant coursework",
      research: "Research & academic projects",
    },
    expertise: {
      title: "Expertise & Capabilities",
      lead: "No percentage bars. Every capability is tied to where it was actually applied or is being developed.",
      applied: "Applied in practice",
      developing: "Developing",
      evidence: "Evidence",
    },
    cases: {
      title: "Case Studies",
      lead: "A library of strategic analyses. Each case is labelled by type, so real-company work is never confused with academic or hypothetical exercises.",
      search: "Search case studies",
      allTypes: "All types",
      allCategories: "All categories",
      results: (n: number) => `${n} ${n === 1 ? "case" : "cases"}`,
      none: "No case studies match your search.",
      empty: "Case studies are being prepared and will be published here soon.",
      onThisPage: "On this page",
      sources: "Sources & References",
      frameworks: "Frameworks",
      back: "All case studies",
      types: {
        "real-company": "Real company · public sources",
        academic: "Academic",
        personal: "Personal project",
        hypothetical: "Hypothetical",
      } as Record<string, string>,
      typeNotes: {
        "real-company": "Based solely on publicly available information. No confidential or internal company data is used.",
        academic: "Prepared as part of academic coursework.",
        personal: "An independent personal project.",
        hypothetical: "A hypothetical scenario created for analytical practice. It does not describe a real engagement.",
      } as Record<string, string>,
    },
    books: {
      title: "Reading Room",
      lead: "The books shaping how I think about strategy, brands, people and decisions.",
      search: "Search books or authors",
      allCategories: "All categories",
      allStatus: "Any status",
      status: { read: "Read", reading: "Reading", "to-read": "To read" } as Record<string, string>,
      takeaways: "Key takeaways",
      apply: "Applied at work",
      review: "My take",
      none: "No books match your filters.",
      empty: "The reading list is being curated.",
    },
    certs: {
      title: "Certifications",
      lead: "Professional certificates, programmes and an ongoing learning journey.",
      verify: "Verify credential",
      outcomes: "What I gained",
      empty: "Certifications will be listed here soon.",
    },
    vision: {
      title: "Professional Vision",
      lead: "Where I am heading — and the principles I intend to get there with.",
      horizons: { short: "Short term", medium: "Medium term", long: "Long term" },
      manifesto: "Professional Philosophy",
    },
    contact: {
      title: "Contact",
      lead: "For roles, collaborations or a conversation about strategy and growth.",
      name: "Name",
      email: "Email",
      company: "Company (optional)",
      subject: "Subject",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      sent: "Thank you — your message has been sent.",
      error: "Something went wrong. Please email me directly.",
      mailto: "Your email app will open with the message ready to send.",
      direct: "Direct",
      resume: "Résumé",
      download: "Download CV (PDF)",
      required: "Required",
    },
    footer: { rights: "All rights reserved." },
    notFound: "Page not found",
  },
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      experience: "Deneyim",
      education: "Eğitim",
      expertise: "Yetkinlikler",
      caseStudies: "Vaka Çalışmaları",
      readingRoom: "Okuma Odası",
      certifications: "Sertifikalar",
      vision: "Vizyon",
      contact: "İletişim",
      menu: "Menü",
      close: "Kapat",
      more: "Diğer",
    },
    theme: { light: "Açık temaya geç", dark: "Koyu temaya geç" },
    langSwitch: "English",
    langSwitchLabel: "View this page in English",
    skip: "İçeriğe geç",
    draft: "Taslak",
    draftNote: "Yalnızca önizleme modunda görünür — tamamlanana kadar canlı sitede gizlidir.",
    enOnly: "Bu içerik şu an yalnızca İngilizce olarak mevcuttur.",
    cta: { work: "Çalışmalarımı İncele", resume: "Özgeçmişi Gör", contact: "İletişime geç", all: "Tümünü gör", readCase: "Vakayı oku" },
    home: {
      profile: "Profil",
      focus: "Odak alanları",
      insights: "Profil analizleri",
      insightsSub: "Geçerliliği kanıtlanmış envanterlerin çalışma biçimim hakkında söyledikleri.",
      selected: "Seçilmiş vaka çalışmaları",
      career: "Kariyer özeti",
      contactTitle: "Anlamlı bir şey inşa edelim.",
      openTo: "Şu an ilgilendiğim alanlar",
      now: "Bugün",
      next: "Sonraki adım",
    },
    about: {
      title: "Hakkımda",
      lead: "Eğitimiyle mühendis, deneyimiyle ticari operasyon insanı, yönelimiyle stratejist.",
    },
    experience: {
      title: "Deneyim",
      lead: "Kariyer zaman çizelgesi — her yetkinliğin nerede kazanıldığını görmek için filtreleyin.",
      all: "Tümü",
      responsibilities: "Sorumluluklar",
      tools: "Araçlar",
      projects: "Projeler",
      results: "Ölçülebilir sonuçlar",
      competencies: "Kazanılan yetkinlikler",
      present: "Günümüz",
      none: "Bu filtreye uyan kayıt yok.",
    },
    education: {
      title: "Eğitim",
      lead: "Disiplinler arası bir temel: mühendislik titizliği ile yönetim düşüncesinin buluşması.",
      why: "Bu birleşim neden önemli",
      achievements: "Başarılar",
      courses: "İlgili dersler",
      research: "Araştırmalar ve akademik projeler",
    },
    expertise: {
      title: "Uzmanlık ve Yetkinlikler",
      lead: "Yüzde çubukları yok. Her yetkinlik, gerçekten uygulandığı ya da geliştirildiği yere bağlı.",
      applied: "Uygulamada",
      developing: "Gelişmekte",
      evidence: "Kanıt",
    },
    cases: {
      title: "Vaka Çalışmaları",
      lead: "Stratejik analizlerden oluşan bir kütüphane. Her vaka türüyle etiketlenir; gerçek şirket çalışmaları akademik veya hipotetik çalışmalarla karışmaz.",
      search: "Vaka çalışmalarında ara",
      allTypes: "Tüm türler",
      allCategories: "Tüm kategoriler",
      results: (n: number) => `${n} vaka`,
      none: "Aramanıza uyan vaka çalışması yok.",
      empty: "Vaka çalışmaları hazırlanıyor, yakında burada yayımlanacak.",
      onThisPage: "Bu sayfada",
      sources: "Kaynaklar ve Referanslar",
      frameworks: "Çerçeveler",
      back: "Tüm vaka çalışmaları",
      types: {
        "real-company": "Gerçek şirket · açık kaynaklar",
        academic: "Akademik",
        personal: "Kişisel proje",
        hypothetical: "Hipotetik",
      } as Record<string, string>,
      typeNotes: {
        "real-company": "Yalnızca kamuya açık bilgilere dayanır. Gizli veya kurum içi şirket verisi kullanılmamıştır.",
        academic: "Akademik ders kapsamında hazırlanmıştır.",
        personal: "Bağımsız bir kişisel projedir.",
        hypothetical: "Analitik pratik için oluşturulmuş hipotetik bir senaryodur. Gerçek bir projeyi anlatmaz.",
      } as Record<string, string>,
    },
    books: {
      title: "Okuma Odası",
      lead: "Strateji, markalar, insanlar ve kararlar hakkındaki düşüncemi şekillendiren kitaplar.",
      search: "Kitap veya yazar ara",
      allCategories: "Tüm kategoriler",
      allStatus: "Tüm durumlar",
      status: { read: "Okundu", reading: "Okunuyor", "to-read": "Okunacak" } as Record<string, string>,
      takeaways: "Temel çıkarımlar",
      apply: "İş hayatına uygulanışı",
      review: "Kişisel değerlendirme",
      none: "Filtrelerinize uyan kitap yok.",
      empty: "Okuma listesi hazırlanıyor.",
    },
    certs: {
      title: "Sertifikalar",
      lead: "Profesyonel sertifikalar, eğitim programları ve süregelen öğrenme yolculuğu.",
      verify: "Sertifikayı doğrula",
      outcomes: "Kazanımlar",
      empty: "Sertifikalar yakında burada listelenecek.",
    },
    vision: {
      title: "Profesyonel Vizyon",
      lead: "Nereye gittiğim — ve oraya hangi ilkelerle varmak istediğim.",
      horizons: { short: "Kısa vade", medium: "Orta vade", long: "Uzun vade" },
      manifesto: "Profesyonel Felsefe",
    },
    contact: {
      title: "İletişim",
      lead: "Pozisyonlar, iş birlikleri ya da strateji ve büyüme üzerine bir sohbet için.",
      name: "Ad Soyad",
      email: "E-posta",
      company: "Şirket (isteğe bağlı)",
      subject: "Konu",
      message: "Mesaj",
      send: "Mesajı gönder",
      sending: "Gönderiliyor…",
      sent: "Teşekkürler — mesajınız iletildi.",
      error: "Bir sorun oluştu. Lütfen doğrudan e-posta gönderin.",
      mailto: "E-posta uygulamanız, mesaj hazır şekilde açılacak.",
      direct: "Doğrudan",
      resume: "Özgeçmiş",
      download: "CV'yi indir (PDF)",
      required: "Zorunlu",
    },
    footer: { rights: "Tüm hakları saklıdır." },
    notFound: "Sayfa bulunamadı",
  },
};

export type Dict = (typeof dict)["en"];
export function getDict(lang: Lang): Dict {
  return dict[lang] as Dict;
}

export const routes = [
  { key: "about", path: "/about" },
  { key: "experience", path: "/experience" },
  { key: "education", path: "/education" },
  { key: "expertise", path: "/expertise" },
  { key: "caseStudies", path: "/case-studies" },
  { key: "readingRoom", path: "/reading-room" },
  { key: "certifications", path: "/certifications" },
  { key: "vision", path: "/vision" },
  { key: "contact", path: "/contact" },
] as const;
