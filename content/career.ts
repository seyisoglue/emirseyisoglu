// ═════════════════════════════════════════════════════════════════════
//  DENEYİM · EĞİTİM · YETKİNLİKLER
//  Boş alanlar ("" veya []) sitede gizlenir. Rakam uydurma — yalnızca
//  doğrulayabildiğin ve paylaşabileceğin sonuçları yaz.
// ═════════════════════════════════════════════════════════════════════
import type { L, LList } from "@/lib/i18n";

// Yetkinlik etiketleri — Deneyim sayfasındaki filtreler bunlardan oluşur.
export const competencyLabels: Record<string, L> = {
  funnel: { en: "Funnel management", tr: "Huni yönetimi" },
  field: { en: "Field marketing", tr: "Saha pazarlaması" },
  channel: { en: "Channel relationships", tr: "Kanal ilişkileri" },
  analytics: { en: "Performance analysis", tr: "Performans analizi" },
  leadership: { en: "Team leadership", tr: "Ekip liderliği" },
  b2c: { en: "B2C sales", tr: "B2C satış" },
};

export type Experience = {
  id: string;
  company: string;
  position: L;
  start: string; // ör. "2025-01"
  end?: string; // boş = devam ediyor
  location?: L;
  summary?: L;
  responsibilities: LList;
  tools: string[];
  projects: LList;
  results: LList;
  competencies: (keyof typeof competencyLabels)[];
  draft?: boolean;
};

export const experience: Experience[] = [
  {
    id: "admissions",
    company: "", // ← kurum adını yaz
    position: { en: "Marketing & Admissions", tr: "Pazarlama ve Kabul" }, // ← resmi unvanını yaz
    start: "", // ← ör. "2025-01"
    summary: {
      en: "Nearly two years in higher-education enrollment sales, across the full commercial chain from demand generation to registration.",
      tr: "Talep yaratmadan kayda kadar tüm ticari zincirde, yükseköğretim kayıt satışında yaklaşık iki yıl.",
    },
    responsibilities: {
      en: [
        "Managing the B2C enrollment funnel from lead generation to registration.",
        "Planning and executing field marketing activities.",
        "Building and maintaining channel relationships.",
        "Analysing funnel and team performance to guide decisions.",
        "Leading field teams of up to 100 people.",
      ],
      tr: [
        "Aday üretiminden kayda kadar B2C kayıt hunisinin yönetimi.",
        "Saha pazarlama faaliyetlerinin planlanması ve yürütülmesi.",
        "Kanal ilişkilerinin kurulması ve sürdürülmesi.",
        "Kararlara yön vermek için huni ve ekip performansının analizi.",
        "100 kişiye kadar saha ekiplerinin yönetimi.",
      ],
    },
    tools: [], // ← ör. ["Excel", "Power BI", "Salesforce"]
    projects: { en: [], tr: [] }, // ← paylaşılabilir projeler
    results: { en: [], tr: [] }, // ← ölçülebilir sonuçlar (ör. "Dönüşüm oranını X%'ten Y%'ye çıkardım")
    competencies: ["funnel", "b2c", "field", "channel", "analytics", "leadership"],
  },
];

// ── EĞİTİM ─────────────────────────────────────────────────────────────
export type Education = {
  id: string;
  degree: L;
  school: string;
  start?: string;
  end?: string;
  status?: L;
  achievements: LList;
  courses: LList;
  research: LList;
  draft?: boolean;
};

export const education: Education[] = [
  {
    id: "mba",
    degree: { en: "Master of Business Administration (MBA)", tr: "İşletme Yüksek Lisansı (MBA)" },
    school: "", // ← okul adı
    status: { en: "In progress", tr: "Devam ediyor" },
    achievements: { en: [], tr: [] },
    courses: { en: [], tr: [] }, // ← ör. ["Strategic Management", "Marketing Management", "Corporate Finance"]
    research: { en: [], tr: [] },
  },
  {
    id: "bsc",
    degree: { en: "Bachelor's Degree in Engineering", tr: "Mühendislik Lisans Derecesi" }, // ← bölümü yaz (ör. Endüstri Mühendisliği)
    school: "",
    achievements: { en: [], tr: [] },
    courses: { en: [], tr: [] },
    research: { en: [], tr: [] },
  },
];

export const educationWhy: LList = {
  en: [
    "Engineering taught me to model problems: identify variables, constraints and trade-offs, and test assumptions with data.",
    "Business education adds the questions engineering does not ask — what customers value, how markets compete, how decisions create or destroy financial value.",
    "Together they make it possible to move from analysis to recommendation to execution without losing rigour along the way.",
  ],
  tr: [
    "Mühendislik bana problemleri modellemeyi öğretti: değişkenleri, kısıtları ve ödünleşimleri belirlemek, varsayımları veriyle test etmek.",
    "İşletme eğitimi mühendisliğin sormadığı soruları ekliyor: müşteriler neye değer verir, pazarlar nasıl rekabet eder, kararlar finansal değeri nasıl yaratır ya da yok eder.",
    "Birlikte, titizliği kaybetmeden analizden öneriye ve uygulamaya geçmeyi mümkün kılıyorlar.",
  ],
};

// ── YETKİNLİKLER ───────────────────────────────────────────────────────
// status: "applied" = iş deneyiminde uygulandı · "developing" = eğitim/proje ile gelişiyor
// evidence: { type: "experience" | "education" | "case" | "cert", id, note }
export type Evidence = { type: "experience" | "education" | "case" | "cert"; id: string; note: L };
export type Capability = {
  id: string;
  title: L;
  description: L;
  status: "applied" | "developing";
  skills: LList;
  evidence: Evidence[];
};

export const capabilities: Capability[] = [
  {
    id: "strategy",
    title: { en: "Business & Corporate Strategy", tr: "İş ve Kurumsal Strateji" },
    description: {
      en: "Structuring strategic questions, assessing competitive position and translating analysis into choices.",
      tr: "Stratejik soruları yapılandırmak, rekabet konumunu değerlendirmek ve analizi seçimlere dönüştürmek.",
    },
    status: "developing",
    skills: { en: ["Competitive analysis", "Strategic frameworks", "Market entry logic"], tr: ["Rekabet analizi", "Stratejik çerçeveler", "Pazara giriş mantığı"] },
    evidence: [{ type: "education", id: "mba", note: { en: "MBA coursework", tr: "MBA dersleri" } }],
  },
  {
    id: "brand",
    title: { en: "Brand Strategy & Positioning", tr: "Marka Stratejisi ve Konumlandırma" },
    description: {
      en: "Defining who a brand is for, what it stands for and why it should be chosen.",
      tr: "Bir markanın kimin için olduğunu, neyi temsil ettiğini ve neden seçilmesi gerektiğini tanımlamak.",
    },
    status: "developing",
    skills: { en: ["Segmentation & targeting", "Value proposition", "Positioning"], tr: ["Segmentasyon ve hedefleme", "Değer önerisi", "Konumlandırma"] },
    evidence: [{ type: "education", id: "mba", note: { en: "MBA coursework", tr: "MBA dersleri" } }],
  },
  {
    id: "marketing",
    title: { en: "Marketing & Consumer Insights", tr: "Pazarlama ve Tüketici İçgörüsü" },
    description: {
      en: "Understanding how prospects decide, and designing marketing that meets them at each step.",
      tr: "Adayların nasıl karar verdiğini anlamak ve her adımda onlarla buluşan pazarlamayı tasarlamak.",
    },
    status: "applied",
    skills: { en: ["Field marketing", "B2C funnel", "Customer journey"], tr: ["Saha pazarlaması", "B2C huni", "Müşteri yolculuğu"] },
    evidence: [{ type: "experience", id: "admissions", note: { en: "Field marketing and B2C funnel ownership", tr: "Saha pazarlaması ve B2C huni yönetimi" } }],
  },
  {
    id: "growth",
    title: { en: "Commercial Growth", tr: "Ticari Büyüme" },
    description: {
      en: "Building pipeline through channels and partnerships, and converting it into results.",
      tr: "Kanallar ve iş birlikleriyle bir aday havuzu oluşturmak ve bunu sonuca dönüştürmek.",
    },
    status: "applied",
    skills: { en: ["Channel management", "Partnerships", "Sales execution"], tr: ["Kanal yönetimi", "İş birlikleri", "Satış uygulaması"] },
    evidence: [{ type: "experience", id: "admissions", note: { en: "Channel relationships and enrollment sales", tr: "Kanal ilişkileri ve kayıt satışı" } }],
  },
  {
    id: "analytics",
    title: { en: "Business Analytics", tr: "İş Analitiği" },
    description: {
      en: "Turning operational data into performance insight and decisions.",
      tr: "Operasyonel veriyi performans içgörüsüne ve karara dönüştürmek.",
    },
    status: "applied",
    skills: { en: ["Funnel metrics", "Performance reporting", "Quantitative reasoning"], tr: ["Huni metrikleri", "Performans raporlama", "Sayısal akıl yürütme"] },
    evidence: [
      { type: "experience", id: "admissions", note: { en: "Funnel and team performance analysis", tr: "Huni ve ekip performans analizi" } },
      { type: "education", id: "bsc", note: { en: "Engineering education", tr: "Mühendislik eğitimi" } },
    ],
  },
  {
    id: "finance",
    title: { en: "Financial & Business Acumen", tr: "Finansal ve İş Yetkinliği" },
    description: {
      en: "Reading how commercial decisions affect revenue, cost and value.",
      tr: "Ticari kararların gelir, maliyet ve değer üzerindeki etkisini okumak.",
    },
    status: "developing",
    skills: { en: ["Unit economics", "Financial statements", "Business cases"], tr: ["Birim ekonomisi", "Finansal tablolar", "İş gerekçeleri"] },
    evidence: [{ type: "education", id: "mba", note: { en: "MBA coursework", tr: "MBA dersleri" } }],
  },
  {
    id: "problem",
    title: { en: "Problem Solving", tr: "Problem Çözme" },
    description: {
      en: "Structured, hypothesis-driven problem solving rooted in an engineering mindset.",
      tr: "Mühendislik bakış açısına dayanan, yapılandırılmış ve hipotez odaklı problem çözme.",
    },
    status: "applied",
    skills: { en: ["Root-cause analysis", "Process design", "Structured thinking"], tr: ["Kök neden analizi", "Süreç tasarımı", "Yapılandırılmış düşünme"] },
    evidence: [
      { type: "education", id: "bsc", note: { en: "Engineering education", tr: "Mühendislik eğitimi" } },
      { type: "experience", id: "admissions", note: { en: "Improving funnel performance", tr: "Huni performansını iyileştirme" } },
    ],
  },
  {
    id: "leadership",
    title: { en: "Leadership & Management", tr: "Liderlik ve Yönetim" },
    description: {
      en: "Coordinating large field teams around shared targets.",
      tr: "Büyük saha ekiplerini ortak hedefler etrafında koordine etmek.",
    },
    status: "applied",
    skills: { en: ["Team coordination", "Training & onboarding", "Target setting"], tr: ["Ekip koordinasyonu", "Eğitim ve oryantasyon", "Hedef belirleme"] },
    evidence: [{ type: "experience", id: "admissions", note: { en: "Leading teams of up to 100 people", tr: "100 kişiye kadar ekip yönetimi" } }],
  },
];
