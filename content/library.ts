// ═════════════════════════════════════════════════════════════════════
//  OKUMA ODASI · SERTİFİKALAR
//  Aşağıdaki kayıtlar yalnızca BİÇİM ÖRNEĞİDİR (draft: true) ve canlı
//  sitede görünmez. Kendi kayıtlarınla değiştir ve draft satırını sil.
// ═════════════════════════════════════════════════════════════════════
import type { L, LList } from "@/lib/i18n";

export const bookCategories: Record<string, L> = {
  strategy: { en: "Strategy", tr: "Strateji" },
  marketing: { en: "Marketing & Brands", tr: "Pazarlama ve Markalar" },
  psychology: { en: "Psychology & Decisions", tr: "Psikoloji ve Kararlar" },
  leadership: { en: "Leadership", tr: "Liderlik" },
  business: { en: "Business & Economics", tr: "İş ve Ekonomi" },
};

export type Book = {
  id: string;
  title: string;
  author: string;
  category: keyof typeof bookCategories;
  status: "read" | "reading" | "to-read";
  takeaways: LList;
  apply: LList;
  review?: L;
  draft?: boolean;
};

export const books: Book[] = [
  {
    id: "example-1",
    draft: true,
    title: "Book title",
    author: "Author name",
    category: "strategy",
    status: "read",
    takeaways: { en: ["Key takeaway one.", "Key takeaway two."], tr: ["Birinci çıkarım.", "İkinci çıkarım."] },
    apply: { en: ["How you use this idea at work."], tr: ["Bu fikri işte nasıl kullandığın."] },
    review: { en: "Your personal assessment in two or three sentences.", tr: "İki üç cümlelik kişisel değerlendirmen." },
  },
  {
    id: "example-2",
    draft: true,
    title: "Another book",
    author: "Author name",
    category: "marketing",
    status: "reading",
    takeaways: { en: ["Key takeaway."], tr: ["Çıkarım."] },
    apply: { en: [], tr: [] },
  },
];

export type Certification = {
  id: string;
  title: string;
  provider: string;
  date: string; // ör. "2025-06"
  outcomes: LList;
  url?: string; // doğrulama bağlantısı
  file?: string; // public/ altındaki PDF: ör. "/certificates/ornek.pdf"
  draft?: boolean;
};

export const certifications: Certification[] = [
  {
    id: "example",
    draft: true,
    title: "Certificate title",
    provider: "Provider",
    date: "2025-01",
    outcomes: { en: ["What you learned or can now do."], tr: ["Öğrendiğin veya artık yapabildiğin şey."] },
    url: "",
  },
];
