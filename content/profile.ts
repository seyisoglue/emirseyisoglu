// ═════════════════════════════════════════════════════════════════════
//  KİMLİK · İLETİŞİM · ENVANTER TESTLERİ
//  { en: "...", tr: "..." } → iki dilli metin. tr boşsa İngilizce gösterilir.
//  Boş bırakılan ("") alanlar sitede otomatik gizlenir.
// ═════════════════════════════════════════════════════════════════════
import type { L } from "@/lib/i18n";

export const profile = {
  name: "Emir Seyisoğlu",
  // Alan adı bağlanınca yaz (ör. "https://emirseyisoglu.com"). Boşsa Vercel adresi kullanılır.
  siteUrl: "",

  // Arama motorları ve paylaşım önizlemesi için (sayfada görünmez)
  title: { en: "Marketing & Admissions · MBA Candidate", tr: "Pazarlama ve Kabul · MBA Adayı" } as L,
  description: {
    en: "Marketing and admissions professional with a mechanical engineering degree and an MBA in progress. Work, résumé and inventory results.",
    tr: "Makine mühendisliği diplomalı, MBA eğitimine devam eden pazarlama ve kabul uzmanı. Çalışmalar, özgeçmiş ve envanter sonuçları.",
  } as L,

  // ── İLETİŞİM (ana sayfada ve sayfa altında görünür) ──
  email: "emirseyisoglu1@gmail.com",
  linkedin: "https://www.linkedin.com/in/emirseyisoglu",
  phone: "", // göstermek istersen: "+90 541 606 31 83"
  location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" } as L,
  cvUrl: "/cv/Emir-Seyisoglu-CV.pdf",
};

// ── ENVANTER TESTLERİ (MEF HRM, 29 Kasım 2026) ────────────────────────
export type Score = { label: L; score: number };
export type Inventory = { id: string; title: L; summary: L; scores: Score[]; note?: L };

export const inventories = {
  source: {
    en: "MEF HRM Personality, Values and Career Orientation inventories · 29 November 2026",
    tr: "MEF HRM Kişilik, Değerler ve Mesleki Yönelim envanterleri · 29 Kasım 2026",
  } as L,
  caveat: {
    en: "Scores (0–100) show how strongly I agreed with the statements. They are not rankings against other people or measures of competence.",
    tr: "Puanlar (0–100) ifadelere ne ölçüde katıldığımı gösterir. Başkalarıyla kıyas ya da yetkinlik ölçümü değildir.",
  } as L,
  items: [
    {
      id: "personality",
      title: { en: "Personality", tr: "Kişilik" },
      summary: {
        en: "Most prominent trait: conscientiousness — planned, organised and dependable. At work I mostly use a directing, results-oriented style.",
        tr: "En belirgin özellik: sorumluluk — planlı, düzenli ve güvenilir. İş yaşamında en çok yönlendiren, sonuç odaklı stili kullanıyorum.",
      },
      scores: [
        { label: { en: "Conscientiousness", tr: "Sorumluluk" }, score: 98 },
        { label: { en: "Agreeableness", tr: "Uyumluluk" }, score: 88 },
        { label: { en: "Extraversion", tr: "Dışadönüklük" }, score: 85 },
        { label: { en: "Openness to experience", tr: "Deneyime açıklık" }, score: 83 },
        { label: { en: "Work style: Directing (results-oriented)", tr: "Çalışma stili: Yönlendiren (sonuç odaklı)" }, score: 88 },
      ],
    },
    {
      id: "values",
      title: { en: "Values", tr: "Değerler" },
      summary: {
        en: "I am most motivated by achievement, by being someone others can rely on, and by choosing my own path.",
        tr: "Beni en çok başarı, başkalarının güvenebileceği biri olmak ve kendi yolumu çizmek harekete geçiriyor.",
      },
      scores: [
        { label: { en: "Achievement", tr: "Başarı" }, score: 94 },
        { label: { en: "Benevolence & dependability", tr: "İyilikseverlik ve güvenilirlik" }, score: 94 },
        { label: { en: "Self-direction", tr: "Kendi yolunu çizme" }, score: 84 },
        { label: { en: "Universalism & tolerance", tr: "Duyarlılık ve hoşgörü" }, score: 78 },
      ],
    },
    {
      id: "career",
      title: { en: "Career orientation", tr: "Mesleki yönelim" },
      summary: {
        en: "Holland code EIS: Enterprising, Investigative, Social. My interest profile is closest to business, economics and finance.",
        tr: "Holland kodu EIS: Girişimci, Araştırmacı, Destekleyici. İlgi profilim en çok işletme, ekonomi ve finans alanına yakın.",
      },
      scores: [
        { label: { en: "Leadership", tr: "Liderlik" }, score: 97 },
        { label: { en: "Analysis", tr: "Analiz" }, score: 69 },
        { label: { en: "Helping & support", tr: "Yardım ve destek" }, score: 66 },
        { label: { en: "Creativity", tr: "Yaratıcılık" }, score: 59 },
      ],
    },
  ] as Inventory[],
};
