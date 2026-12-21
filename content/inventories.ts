// ═════════════════════════════════════════════════════════════════════
//  ENVANTER TESTLERİ — MEF HRM, 29 Kasım 2026
//  Puanlar 0–100: ifadelere katılım düzeyi (başkalarıyla kıyas değildir).
//  Bir satırı sitede göstermek istemezsen silmen yeterli.
// ═════════════════════════════════════════════════════════════════════
import type { L } from "@/lib/i18n";

export const inventoryMeta = {
  source: {
    en: "MEF HRM Personality, Values and Career Orientation inventories · 29 November 2026",
    tr: "MEF HRM Kişilik, Değerler ve Mesleki Yönelim envanterleri · 29 Kasım 2026",
  } as L,
  caveat: {
    en: "Scores (0–100) show how strongly I agreed with the statements. They are not rankings against other people or measures of competence. The values form is a pre-release version.",
    tr: "Puanlar (0–100) ifadelere ne ölçüde katıldığımı gösterir. Başkalarıyla kıyas ya da yetkinlik ölçümü değildir. Değerler formu ön sürümdür.",
  } as L,
};

// ── KİŞİLİK ─────────────────────────────────────────────────────────────
export const personality = {
  title: { en: "Personality", tr: "Kişilik" } as L,
  headline: { en: "Directing, results-oriented", tr: "Yönlendiren, sonuç odaklı" } as L,
  summary: {
    en: "In professional life I currently use the directing style most — 17 points ahead of the next. My most prominent trait is conscientiousness: planned, organised and dependable; I finish work on time and with care.",
    tr: "Profesyonel iş yaşamında şu an en çok yönlendiren stili kullanıyorum — bir sonraki stilden 17 puan önde. En belirgin özelliğim sorumluluk: planlı, düzenli ve güvenilirim; işi zamanında ve özenle bitiririm.",
  } as L,
  // Davranış stili (profesyonel iş yaşamı)
  styles: [
    { key: "directing", label: { en: "Directing", tr: "Yönlendiren" }, sub: { en: "Decisiveness & results", tr: "Kararlılık ve sonuç" }, score: 88 },
    { key: "influencing", label: { en: "Influencing", tr: "Etki bırakan" }, sub: { en: "Interaction & persuasion", tr: "Etkileşim ve ikna" }, score: 63 },
    { key: "supporting", label: { en: "Supporting", tr: "Destekleyici" }, sub: { en: "Patience & cooperation", tr: "Sabır ve iş birliği" }, score: 71 },
    { key: "detailed", label: { en: "Detailed", tr: "Detaycı" }, sub: { en: "Analysis & precision", tr: "Analiz ve titizlik" }, score: 71 },
  ],
  // Beş faktör kişilik özellikleri
  traits: [
    { label: { en: "Conscientiousness", tr: "Sorumluluk" }, score: 98 },
    { label: { en: "Agreeableness", tr: "Uyumluluk" }, score: 88 },
    { label: { en: "Extraversion", tr: "Dışadönüklük" }, score: 85 },
    { label: { en: "Openness to experience", tr: "Deneyime açıklık" }, score: 83 },
    { label: { en: "Emotional stability", tr: "Duygusal denge" }, score: 58 },
  ],
};

// ── DEĞERLER ────────────────────────────────────────────────────────────
export type Band = "high" | "mid" | "low";
export const values = {
  title: { en: "Values", tr: "Değerler" } as L,
  headline: { en: "Achievement, dependability, self-direction", tr: "Başarı, güvenilirlik, kendi yolunu çizme" } as L,
  summary: {
    en: "I am most motivated where success is visible and relationships are built on trust. Of the four higher-order dimensions, caring for others (self-transcendence) stands out.",
    tr: "En çok, başarının görünür olduğu ve ilişkilerin güvene dayandığı ortamlarda motive oluyorum. Dört üst boyut içinde başkalarını gözetme öne çıkıyor.",
  } as L,
  scores: [
    { label: { en: "Achievement", tr: "Başarı" }, score: 94, band: "high" as Band },
    { label: { en: "Benevolence & dependability", tr: "İyilikseverlik ve güvenilirlik" }, score: 94, band: "high" as Band },
    { label: { en: "Self-direction", tr: "Kendi yolunu çizme" }, score: 84, band: "high" as Band },
    { label: { en: "Universalism & tolerance", tr: "Duyarlılık ve hoşgörü" }, score: 78, band: "mid" as Band },
    { label: { en: "Power & status", tr: "Güç ve statü" }, score: 66, band: "low" as Band },
    { label: { en: "Novelty & excitement", tr: "Yenilik ve heyecan" }, score: 66, band: "low" as Band },
    { label: { en: "Rules & courtesy", tr: "Kurallar ve nezaket" }, score: 66, band: "low" as Band },
    { label: { en: "Risk avoidance", tr: "Riskten kaçınma" }, score: 63, band: "low" as Band },
  ],
  // Schwartz üst boyutları (değer puanlarının ortalamalarından hesaplanır)
  compass: {
    conservation: (63 + 66) / 2, // Riskten kaçınma + Kurallar
    openness: (84 + 66) / 2, // Kendi yolunu çizme + Yenilik
    selfTranscendence: (94 + 78) / 2, // İyilikseverlik + Duyarlılık
    selfEnhancement: (94 + 66) / 2, // Başarı + Güç
  },
};

// ── MESLEKİ YÖNELİM ─────────────────────────────────────────────────────
export const career = {
  title: { en: "Career orientation", tr: "Mesleki yönelim" } as L,
  headline: { en: "Holland code EIS", tr: "Holland kodu EIS" } as L,
  summary: {
    en: "My dominant interest is Enterprising, followed by Investigative and Social. Leadership is by far my strongest interest area.",
    tr: "En baskın ilgim Girişimci; onu Araştırmacı ve Destekleyici izliyor. Liderlik açık ara en güçlü ilgi alanım.",
  } as L,
  code: ["E", "I", "S"],
  riasec: [
    { key: "R", label: { en: "Realistic", tr: "Uygulamacı" }, score: 41 },
    { key: "I", label: { en: "Investigative", tr: "Araştırmacı" }, score: 69 },
    { key: "A", label: { en: "Artistic", tr: "Yaratıcı" }, score: 59 },
    { key: "S", label: { en: "Social", tr: "Destekleyici" }, score: 66 },
    { key: "E", label: { en: "Enterprising", tr: "Girişimci" }, score: 97 },
    { key: "C", label: { en: "Conventional", tr: "Sistematik" }, score: 53 },
  ],
  interests: [
    { label: { en: "Leadership", tr: "Liderlik" }, score: 97 },
    { label: { en: "Analysis", tr: "Analiz" }, score: 69 },
    { label: { en: "Helping & support", tr: "Yardım ve destek" }, score: 66 },
    { label: { en: "Creativity", tr: "Yaratıcılık" }, score: 59 },
    { label: { en: "Pushing boundaries", tr: "Sınırlarını keşfetme" }, score: 56 },
    { label: { en: "Organisation", tr: "Organizasyon" }, score: 53 },
    { label: { en: "Hands-on skills", tr: "Uygulama ve beceri" }, score: 41 },
    { label: { en: "Languages", tr: "Yabancı dil yatkınlığı" }, score: 41 },
  ],
  fields: [
    { label: { en: "Business, Economics & Finance", tr: "İşletme, Ekonomi ve Finans" } },
    { label: { en: "Media & Communication", tr: "Medya ve İletişim" } },
    { label: { en: "Law, Public Administration & Security", tr: "Hukuk, Kamu Yönetimi ve Güvenlik" } },
  ],
};
