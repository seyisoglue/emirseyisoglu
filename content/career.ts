// ═════════════════════════════════════════════════════════════════════
//  ÖZGEÇMİŞ: deneyim · eğitim · sertifikalar · etkinlikler · beceriler
//  Kaynak: Emir_Seyisoglu_CV_21.12.2026.pdf
// ═════════════════════════════════════════════════════════════════════
import type { L, LList } from "@/lib/i18n";

export type Role = { title: L; type?: L; start: string; end?: string; points: LList };
export type Experience = { id: string; company: string; location: string; roles: Role[] };

export const experience: Experience[] = [
  {
    id: "mef",
    company: "MEF University",
    location: "Sarıyer, Istanbul",
    roles: [
      {
        title: { en: "Marketing & Admissions Assistant Specialist", tr: "Pazarlama ve Kabul Uzman Yardımcısı" },
        start: "2025-02",
        points: {
          en: [
            "Contributed, as part of the admissions team, to lifting enrollment occupancy (the unit's sales target) from 87% to 93.76% (+6.76 pp) in year one, reversing a multi-year decline.",
            "Independently run all admissions performance analysis: benchmark occupancy rates against prior years, prepare event performance reports and analyse competitor universities.",
            "Lead a 20-person team during the academic year and a 100-person team in the summer preference period, owning recruitment, task allocation and individual event scheduling.",
            "Manage high schools and counselors as key channel partners via visits, joint events and promotional materials.",
            "Manage the B2C prospect funnel through one-to-one consultations, following up from first inquiry to application.",
            "Coordinate timelines and resources for large-scale campaigns and events; track marketing budget spending.",
            "Designed and built TanıtımApp on my own initiative: a CRM reporting tool with n8n email and calendar automation.",
          ],
          tr: [
            "Kabul ekibinin bir parçası olarak, birimin satış hedefi olan kayıt doluluk oranının ilk yılda %87'den %93,76'ya (+6,76 puan) çıkmasına ve yıllardır süren düşüşün tersine dönmesine katkı sağladım.",
            "Kabul performans analizlerinin tamamını bağımsız yürütüyorum: doluluk oranlarını önceki yıllarla kıyaslıyor, etkinlik performans raporları hazırlıyor ve rakip üniversiteleri analiz ediyorum.",
            "Akademik yıl boyunca 20 kişilik, yaz tercih döneminde 100 kişilik ekibi yönetiyor; işe alım, görev dağılımı ve etkinlik planlamasını üstleniyorum.",
            "Liseleri ve rehber öğretmenleri ziyaretler, ortak etkinlikler ve tanıtım materyalleriyle kilit kanal ortakları olarak yönetiyorum.",
            "B2C aday hunisini bire bir görüşmelerle, ilk temastan başvuruya kadar takip ederek yönetiyorum.",
            "Büyük ölçekli kampanya ve etkinliklerin takvim ve kaynaklarını koordine ediyor, pazarlama bütçesi harcamalarını takip ediyorum.",
            "Kendi inisiyatifimle TanıtımApp'i tasarlayıp geliştirdim: n8n ile e-posta ve takvim otomasyonu içeren bir CRM raporlama aracı.",
          ],
        },
      },
      {
        title: { en: "Corporate Relations Promotion Team Coordinator", tr: "Kurumsal İlişkiler Tanıtım Ekibi Koordinatörü" },
        type: { en: "Part-time", tr: "Yarı zamanlı" },
        start: "2024-07",
        end: "2025-01",
        points: {
          en: ["Organised “A Day at University” with the Dean of Students and clubs; coordinated school-visit promotion teams."],
          tr: ["Öğrenci Dekanlığı ve kulüplerle “Üniversitede Bir Gün” etkinliğini düzenledim; okul ziyareti tanıtım ekiplerini koordine ettim."],
        },
      },
    ],
  },
  {
    id: "altinay",
    company: "Altınay Robotics",
    location: "Kartal, Istanbul",
    roles: [
      {
        title: { en: "R&D Intern", tr: "Ar-Ge Stajyeri" },
        start: "2024-07",
        end: "2024-09",
        points: {
          en: ["TÜBİTAK-supported robotic-arm project, Future Systems Department."],
          tr: ["TÜBİTAK destekli robotik kol projesi, Gelecek Sistemler Departmanı."],
        },
      },
    ],
  },
  {
    id: "production",
    company: "Silverline Appliances · Timay & Tempo",
    location: "Merzifon, Amasya",
    roles: [
      {
        title: { en: "Production Intern", tr: "Üretim Stajyeri" },
        start: "2023-07",
        end: "2023-09",
        points: { en: [], tr: [] },
      },
    ],
  },
];

export type Education = { id: string; degree: L; school: string; start?: string; end: string; expected?: boolean; points: LList; cases?: { label: string; href: string }[] };

export const education: Education[] = [
  {
    id: "mba",
    degree: { en: "Master of Business Administration (MBA)", tr: "İşletme Yüksek Lisansı (MBA)" },
    school: "MEF University, Istanbul",
    start: "2026-08",
    end: "2028-06",
    expected: true,
    points: {
      en: ["Thesis programme · Focus: Strategy, Brand & Marketing Management", "Thesis interest: brand positioning"],
      tr: ["Tezli program · Odak: Strateji, Marka ve Pazarlama Yönetimi", "Tez ilgisi: marka konumlandırma"],
    },
    cases: [
      { label: "Brand X", href: "/case-studies/brand-x" },
      { label: "Kahve Dünyası UK", href: "/case-studies/kahve-dunyasi-uk" },
    ],
  },
  {
    id: "bsc",
    degree: { en: "B.Sc. Mechanical Engineering, Minor in Business Administration", tr: "Makine Mühendisliği Lisans, İşletme Yan Dal" },
    school: "MEF University, Istanbul",
    end: "2025-06",
    points: {
      en: ["GPA 3.06 / 4.00", "100% scholarship", "100% English-taught"],
      tr: ["GNO 3,06 / 4,00", "%100 burslu", "%100 İngilizce eğitim"],
    },
  },
];

export const certifications = [
  { title: "Leading Transformations: Manage Change", provider: "Macquarie University", year: "2024" },
  { title: "Young Executive Academy", provider: "Go Academy", year: "2024" },
  { title: "Project Management", provider: "UC Irvine", year: "" },
  { title: "YetGen", provider: "YetGen", year: "" },
  { title: "Artificial Intelligence", provider: "IBM", year: "" },
];

export const activities: LList = {
  en: [
    "Founder & President, MEF Technic Club",
    "Founder & Board Member, Mechanical Engineering Club",
    "Vice President, Industrial Engineering Club (3 years); also Social Media Team Leader",
    "Certified Student Mentor: mentored 5 students since 2021; certified by MEF University in 2023",
  ],
  tr: [
    "Kurucu ve Başkan, MEF Teknik Kulübü",
    "Kurucu ve Yönetim Kurulu Üyesi, Makine Mühendisliği Kulübü",
    "Başkan Yardımcısı, Endüstri Mühendisliği Kulübü (3 yıl); Sosyal Medya Ekip Lideri",
    "Sertifikalı Öğrenci Mentoru: 2021'den bu yana 5 öğrenciye mentorluk; MEF Üniversitesi sertifikası, 2023",
  ],
};

export const skills: { label: L; items: string }[] = [
  { label: { en: "Commercial", tr: "Ticari" }, items: "B2C sales funnel · Channel and key stakeholder management · Field marketing · Customer acquisition" },
  { label: { en: "Analytics", tr: "Analitik" }, items: "Competitor analysis · Funnel analysis · CRM reporting · Excel (pivot tables, XLOOKUP)" },
  { label: { en: "Tools", tr: "Araçlar" }, items: "Microsoft Office · n8n · Zapier · PostHog · Claude, Claude Code" },
  { label: { en: "Languages", tr: "Diller" }, items: "English (C1)" },
];
