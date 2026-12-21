// ═════════════════════════════════════════════════════════════════════
//  KİMLİK · İLETİŞİM   (envanterler: content/inventories.ts)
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
