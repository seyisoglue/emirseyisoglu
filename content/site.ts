// ─────────────────────────────────────────────────────────────
//  Sitedeki tüm kişisel bilgiler bu dosyada.
//  Boş bıraktığın alanlar ("") sitede otomatik olarak gizlenir.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Emir Seyisoğlu",
  role: "Marketing & Admissions Professional",
  location: "", // ör. "İstanbul, Türkiye"

  // Ana başlık (hero)
  headline: "I turn enrollment funnels into growth engines.",
  intro:
    "Marketing and admissions professional with an engineering background and an MBA in progress. Nearly two years in higher-education enrollment sales — managing B2C funnels, running field marketing, building channel relationships and leading teams of up to 100.",

  // Şu an aradığın roller
  lookingFor: ["Trade Marketing", "Key Account Management", "Business Development"],

  // İletişim — doldurman gerekiyor
  email: "", // ör. "emir@ornek.com"
  linkedin: "", // ör. "https://www.linkedin.com/in/kullaniciadi"
  cvUrl: "", // CV'ni /public klasörüne koyarsan: "/emir-seyisoglu-cv.pdf"

  // Öne çıkan rakamlar (hero altında)
  highlights: [
    { value: "~2 yrs", label: "Higher-education enrollment sales" },
    { value: "100", label: "People led in field teams" },
    { value: "B2C", label: "Funnel ownership, lead to enrollment" },
  ],

  about: [
    "I started as an engineer, which is why I still think in systems: every funnel has inputs, conversion points and bottlenecks that can be measured and fixed.",
    "In higher-education admissions I have owned the full student journey — from the first touchpoint at a school fair to the signed enrollment — and learned that the numbers only move when the people in the field move with them.",
    "I'm now completing my MBA and looking to bring this mix of analytical rigour and on-the-ground execution to trade marketing, key account management and business development.",
  ],

  capabilities: [
    {
      title: "B2C funnel management",
      text: "Lead generation, follow-up cadences and conversion tracking across every stage of the enrollment journey.",
    },
    {
      title: "Field marketing",
      text: "Planning and running on-site activations, school visits and events — and measuring what they actually bring in.",
    },
    {
      title: "Channel relationships",
      text: "Building and maintaining partnerships with schools, counsellors and agencies that feed a steady pipeline.",
    },
    {
      title: "Performance analysis",
      text: "Turning funnel data into dashboards, targets and weekly decisions that teams can act on.",
    },
    {
      title: "Team leadership",
      text: "Recruiting, training and coordinating field teams of up to 100 people around shared goals.",
    },
    {
      title: "Engineering mindset",
      text: "Structured problem solving, process design and comfort with numbers, inherited from an engineering degree.",
    },
  ],

  // Deneyim ve eğitim — kurum adlarını ve tarihleri doldur
  experience: [
    {
      role: "Marketing & Admissions",
      org: "", // ör. "XYZ Üniversitesi"
      period: "", // ör. "2025 — Present"
      points: [
        "Own the B2C enrollment funnel from lead generation to registration.",
        "Plan and run field marketing operations with teams of up to 100 people.",
        "Manage channel relationships with schools and partners.",
        "Track and report funnel performance to guide weekly decisions.",
      ],
    },
  ],

  education: [
    { degree: "MBA (in progress)", school: "", period: "" },
    { degree: "B.Sc. Engineering", school: "", period: "" },
  ],
};

export type Site = typeof site;
