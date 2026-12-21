// ═════════════════════════════════════════════════════════════════════
//  KİMLİK · İLETİŞİM · HAKKIMDA · ENVANTERLER · HEDEFLER
//  { en: "...", tr: "..." } → iki dilli metin. tr boşsa İngilizce gösterilir.
//  Boş bırakılan ("") alanlar sitede otomatik gizlenir.
// ═════════════════════════════════════════════════════════════════════
import type { L, LList } from "@/lib/i18n";

export const profile = {
  name: "Emir Seyisoğlu",
  // Alan adı bağlanınca yaz (ör. "https://emirseyisoglu.com"). Boşsa Vercel adresi kullanılır.
  siteUrl: "",

  title: {
    en: "Marketing & Admissions · Mechanical Engineer · MBA Candidate",
    tr: "Pazarlama ve Kabul · Makine Mühendisi · MBA Adayı",
  } as L,

  tagline: { en: "Think strategically. Build meaningfully.", tr: "Stratejik düşün. Anlamlı inşa et." } as L,

  intro: {
    en: "Marketing and admissions professional with a mechanical engineering degree and an MBA in progress. For over two years at MEF University I have worked across the B2C enrollment funnel, field marketing, channel relationships and performance analysis, leading teams of up to 100. I am now building towards trade marketing and key account management.",
    tr: "Makine mühendisliği diplomalı, MBA eğitimine devam eden bir pazarlama ve kabul uzmanıyım. İki yılı aşkın süredir MEF Üniversitesi'nde B2C kayıt hunisi, saha pazarlaması, kanal ilişkileri ve performans analizi üzerinde çalışıyor, 100 kişiye kadar ekipleri yönetiyorum. Bir sonraki adımım trade marketing ve kilit müşteri yönetimi.",
  } as L,

  facts: [
    { label: { en: "Now", tr: "Bugün" }, value: { en: "Marketing & Admissions Assistant Specialist, MEF University", tr: "Pazarlama ve Kabul Uzman Yardımcısı, MEF Üniversitesi" } },
    { label: { en: "Studying", tr: "Eğitim" }, value: { en: "MBA, MEF University (expected 2028)", tr: "MBA, MEF Üniversitesi (beklenen mezuniyet 2028)" } },
    { label: { en: "Next", tr: "Hedef" }, value: { en: "Trade marketing · Key account management · Business development", tr: "Trade marketing · Kilit müşteri yönetimi · İş geliştirme" } },
    { label: { en: "Based in", tr: "Konum" }, value: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" } },
  ] as { label: L; value: L }[],

  openTo: {
    en: ["Trade Marketing", "Key Account Management", "Business Development"],
    tr: ["Trade Marketing", "Kilit Müşteri Yönetimi", "İş Geliştirme"],
  } as LList,

  // ── İLETİŞİM ──
  email: "emirseyisoglu1@gmail.com",
  linkedin: "https://www.linkedin.com/in/emirseyisoglu",
  cvUrl: "/cv/Emir-Seyisoglu-CV.pdf",
  // Portre eklemek için: public/portrait.jpg → "/portrait.jpg"
  portrait: "",
};

// ── ÖNE ÇIKANLAR (ana sayfa) ───────────────────────────────────────────
export const highlights = [
  { value: "87% → 93.76%", label: { en: "Enrollment occupancy in my first year, as part of the admissions team", tr: "İlk yılımda kayıt doluluk oranı (kabul ekibinin parçası olarak)" } },
  { value: "20 → 100", label: { en: "People led: academic year vs. summer preference period", tr: "Yönetilen ekip: akademik yıl ve yaz tercih dönemi" } },
  { value: "TanıtımApp", label: { en: "CRM reporting tool I designed and built on my own initiative", tr: "Kendi inisiyatifimle tasarlayıp geliştirdiğim CRM raporlama aracı" } },
] as { value: string; label: L }[];

// ── NE KATIYORUM (ana sayfa) — her biri bir kanıta bağlı ────────────
export const strengths = [
  {
    title: { en: "Commercial execution", tr: "Ticari uygulama" },
    text: {
      en: "Running the B2C funnel from first inquiry to application, and managing high schools and counselors as channel partners.",
      tr: "B2C hunisini ilk temastan başvuruya kadar yönetmek; liseleri ve rehber öğretmenleri kanal ortağı olarak yönetmek.",
    },
    proof: { en: "MEF University admissions", tr: "MEF Üniversitesi kabul ekibi" },
  },
  {
    title: { en: "Analysis that drives decisions", tr: "Karara dönüşen analiz" },
    text: {
      en: "Benchmarking occupancy against prior years, event performance reports and competitor university analysis.",
      tr: "Doluluk oranlarını önceki yıllarla kıyaslamak, etkinlik performans raporları ve rakip üniversite analizi.",
    },
    proof: { en: "I run all admissions analysis independently", tr: "Kabul analizlerinin tamamını bağımsız yürütüyorum" },
  },
  {
    title: { en: "Leading at scale", tr: "Ölçekli liderlik" },
    text: {
      en: "Recruiting, allocating tasks and scheduling a team that grows five-fold, from 20 to 100, for the summer peak.",
      tr: "Yaz yoğunluğunda 20 kişiden 100 kişiye, beş katına çıkan bir ekibin işe alımı, görev dağılımı ve planlaması.",
    },
    proof: { en: "Summer preference period", tr: "Yaz tercih dönemi" },
  },
  {
    title: { en: "Building better processes", tr: "Daha iyi süreçler kurmak" },
    text: {
      en: "Bringing school, student and counselor data together with CRM reports, and automating repetitive email and calendar work.",
      tr: "Okul, öğrenci ve rehber öğretmen verisini CRM raporlarıyla birleştirmek; tekrarlanan e-posta ve takvim işlerini otomatikleştirmek.",
    },
    proof: { en: "TanıtımApp · n8n", tr: "TanıtımApp · n8n" },
  },
] as { title: L; text: L; proof: L }[];

// ── HAKKIMDA ───────────────────────────────────────────────────────────
export type AboutSection = { id: string; title: L; body: LList };

export const about: AboutSection[] = [
  {
    id: "who",
    title: { en: "Who I am", tr: "Ben kimim" },
    body: {
      en: [
        "Two parts of my work at MEF University explain me best. During the preference period I coordinated a team of a hundred people. In the same job, I built TanıtımApp to bring the information that team tracked in different places into one tool. In one, I helped people move together; in the other, I designed something that made working together easier.",
        "When I take responsibility for a piece of work, I also think about how it should be done — and how it could be done better tomorrow.",
      ],
      tr: [
        "MEF Üniversitesi'ndeki işimin iki parçası beni en iyi anlatıyor. Tercih döneminde yüz kişilik bir ekibi koordine ettim. Aynı işin içinde, ekibin farklı yerlerden takip ettiği bilgileri tek bir yerde toplamak için TanıtımApp'i geliştirdim. Birinde insanların birlikte hareket etmesini sağladım, diğerinde birlikte çalışmayı kolaylaştıran bir araç tasarladım.",
        "Sorumluluğunu üstlendiğim bir işin nasıl yapılacağını — ve ertesi gün nasıl daha iyi yapılabileceğini — da düşünürüm.",
      ],
    },
  },
  {
    id: "journey",
    title: { en: "From engineering to the market", tr: "Mühendislikten pazara" },
    body: {
      en: [
        "I studied Mechanical Engineering at MEF University on a full scholarship, with a minor in Business Administration, and graduated in June 2025. Production internships and a TÜBİTAK-supported robotic-arm project at Altınay Robotics showed me how technical work is organised.",
        "Before finishing my degree, I joined MEF's promotion and admissions team. School visits and relationships with counselors taught me the field; one-to-one consultations with prospective students taught me how people make the choice; CRM analysis and budget tracking taught me how that work is evaluated.",
        "I am now in MEF's English-taught, thesis-based MBA, focusing on strategy, brand and marketing management.",
      ],
      tr: [
        "MEF Üniversitesi'nde tam burslu olarak Makine Mühendisliği okudum, İşletme yan dalı yaptım ve Haziran 2025'te mezun oldum. Üretim stajları ve Altınay Robotics'teki TÜBİTAK destekli robotik kol projesi bana teknik işin nasıl organize edildiğini gösterdi.",
        "Lisansımı bitirmeden MEF'in tanıtım ve kabul ekibine katıldım. Okul ziyaretleri ve rehber öğretmenlerle ilişkiler bana sahayı, adaylarla bire bir görüşmeler tercih sürecini, CRM analizi ve bütçe takibi ise bu çalışmanın nasıl değerlendirildiğini öğretti.",
        "Şu anda MEF'in İngilizce, tezli MBA programında strateji, marka ve pazarlama yönetimine odaklanıyorum.",
      ],
    },
  },
  {
    id: "think",
    title: { en: "How I think", tr: "Nasıl düşünürüm" },
    body: {
      en: [
        "I like to put different routes to the same goal side by side and work out which one works under which conditions. My MBA thesis interest comes from this: when does focusing on a narrow audience give a brand an advantage, and how does reaching a wider audience change how the brand is seen?",
        "I prefer to answer these questions with real brand examples and data, and to end every analysis with a decision and a way to measure whether it worked.",
      ],
      tr: [
        "Aynı hedefe giden farklı yolları yan yana koyup hangi koşulda hangisinin işe yaradığını anlamaya çalışırım. MBA tez ilgim de buradan geliyor: dar bir kitleye odaklanmak bir markaya ne zaman avantaj sağlar, daha geniş bir kitleye ulaşmak marka algısını nasıl değiştirir?",
        "Bu soruları gerçek marka örnekleri ve veriyle yanıtlamayı, her analizi bir kararla ve bu kararın işe yarayıp yaramadığını nasıl ölçeceğimle bitirmeyi tercih ederim.",
      ],
    },
  },
  {
    id: "values",
    title: { en: "What I value", tr: "Neye değer veririm" },
    body: {
      en: [
        "Achievement and being someone people can rely on matter equally to me. I have led a large team through an intense preference period, and since 2021 I have mentored five students as a certified student mentor — a quieter, longer-term responsibility.",
        "I also value choosing my own path: as a student I helped found two clubs and served as founding president of the MEF Technic Club.",
      ],
      tr: [
        "Başarı ile güvenilir biri olmak benim için eşit derecede önemli. Yoğun bir tercih döneminde kalabalık bir ekibi yönettim; 2021'den bu yana da sertifikalı öğrenci mentoru olarak beş öğrenciye mentorluk yapıyorum — daha az görünür, uzun soluklu bir sorumluluk.",
        "Kendi yolumu çizmeye de değer veririm: öğrenciyken iki kulübün kuruluşunda görev aldım ve MEF Teknik Kulübü'nün kurucu başkanlığını üstlendim.",
      ],
    },
  },
];

// ── ENVANTERLER (MEF HRM, 29 Kasım 2026) ──────────────────────────────
export const inventories = {
  source: {
    en: "MEF HRM Personality, Values and Career Orientation inventories, November 2026. Results reflect my own responses; they are not rankings against others.",
    tr: "MEF HRM Kişilik, Değerler ve Mesleki Yönelim envanterleri, Kasım 2026. Sonuçlar kendi yanıtlarımı yansıtır; başkalarıyla kıyas değildir.",
  } as L,
  items: [
    {
      kind: { en: "Personality", tr: "Kişilik" },
      headline: { en: "Conscientious and results-oriented", tr: "Sorumluluk sahibi ve sonuç odaklı" },
      traits: {
        en: ["Conscientiousness", "Agreeableness", "Extraversion", "Directing style"],
        tr: ["Sorumluluk", "Uyumluluk", "Dışadönüklük", "Yönlendiren stil"],
      },
      text: {
        en: "Planned, organised and dependable. At work I lean towards taking initiative, deciding and moving things to a result.",
        tr: "Planlı, düzenli ve güvenilir. İş yaşamında inisiyatif almaya, karar vermeye ve işi sonuca taşımaya eğilimliyim.",
      },
    },
    {
      kind: { en: "Values", tr: "Değerler" },
      headline: { en: "Achievement, dependability, self-direction", tr: "Başarı, güvenilirlik, kendi yolunu çizme" },
      traits: {
        en: ["Achievement", "Benevolence & dependability", "Self-direction"],
        tr: ["Başarı", "İyilikseverlik ve güvenilirlik", "Kendi yolunu çizme"],
      },
      text: {
        en: "Most motivated where success is visible and relationships are built on trust.",
        tr: "En çok, başarının görünür olduğu ve ilişkilerin güvene dayandığı ortamlarda motive oluyorum.",
      },
    },
    {
      kind: { en: "Career interests", tr: "Mesleki ilgiler" },
      headline: { en: "Enterprising · Investigative · Social", tr: "Girişimci · Araştırmacı · Destekleyici" },
      traits: {
        en: ["Leadership", "Analysis", "Helping & support"],
        tr: ["Liderlik", "Analiz", "Yardım ve destek"],
      },
      text: {
        en: "Leadership is my strongest interest; my profile is closest to business, economics and finance roles.",
        tr: "En güçlü ilgim liderlik; profilim en çok işletme, ekonomi ve finans alanındaki rollere yakın.",
      },
    },
  ] as { kind: L; headline: L; traits: LList; text: L }[],
};

// ── HEDEFLER ───────────────────────────────────────────────────────────
export const goals = [
  {
    horizon: { en: "Near term", tr: "Yakın vade" },
    title: { en: "Commercial experience", tr: "Ticari deneyim" },
    text: {
      en: "Trade marketing or key account management: seeing how shoppers choose in store and how a campaign moves sales, planning jointly with retailers, negotiating and carrying a sales target.",
      tr: "Trade marketing veya kilit müşteri yönetimi: tüketicinin mağazada nasıl seçim yaptığını ve bir kampanyanın satışı nasıl etkilediğini görmek, perakendeciyle ortak plan yapmak, müzakere etmek ve satış hedefi taşımak.",
    },
  },
  {
    horizon: { en: "Medium term", tr: "Orta vade" },
    title: { en: "Growth and strategy decisions", tr: "Büyüme ve strateji kararları" },
    text: {
      en: "Which customer group to invest in, which channel grows profitably, and how price shapes brand perception — where my MBA interest in positioning meets my commercial path.",
      tr: "Hangi müşteri grubuna yatırım yapılacağı, hangi kanalın kârlı büyüdüğü ve fiyatın marka algısını nasıl etkilediği — MBA'deki konumlandırma ilgimle ticari kariyerimin kesiştiği yer.",
    },
  },
  {
    horizon: { en: "Long term", tr: "Uzun vade" },
    title: { en: "Strategy consulting and my own brands", tr: "Strateji danışmanlığı ve kendi markalarım" },
    text: {
      en: "Comparing how different companies make growth decisions, and one day owning the product, price, distribution and financing decisions of a brand of my own.",
      tr: "Farklı şirketlerin büyüme kararlarını karşılaştırmak ve bir gün kendi markamın ürün, fiyat, dağıtım ve finansman kararlarını üstlenmek.",
    },
  },
] as { horizon: L; title: L; text: L }[];
