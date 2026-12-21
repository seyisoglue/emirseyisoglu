// ═════════════════════════════════════════════════════════════════════
//  KİMLİK, İLETİŞİM, HAKKIMDA, ENVANTERLER, VİZYON
//  • { en: "...", tr: "..." } → iki dilli metin. tr boşsa İngilizce gösterilir.
//  • draft: true → yalnızca önizleme modunda görünür (canlı sitede gizli).
//  • Boş bırakılan ("") alanlar sitede otomatik gizlenir.
// ═════════════════════════════════════════════════════════════════════
import type { L, LList } from "@/lib/i18n";

export const profile = {
  name: "Emir Seyisoğlu",
  // Canlı alan adın belli olunca yaz (ör. "https://emirseyisoglu.com"). Boşsa Vercel adresi kullanılır.
  siteUrl: "",

  title: {
    en: "Marketing & Admissions Professional · Engineer · MBA Candidate",
    tr: "Pazarlama ve Kabul Uzmanı · Mühendis · MBA Adayı",
  } as L,

  tagline: { en: "Think strategically. Build meaningfully.", tr: "Stratejik düşün. Anlamlı inşa et." } as L,
  taglineAlt: {
    en: "Where analytical thinking meets business strategy.",
    tr: "Analitik düşüncenin iş stratejisiyle buluştuğu yer.",
  } as L,

  intro: {
    en: "I combine an engineer's analytical discipline with hands-on commercial experience. For nearly two years I have worked in higher-education enrollment — managing B2C funnels, field marketing, channel relationships and performance analysis, and leading teams of up to 100. I am completing an MBA and building towards trade marketing, key account management and business development.",
    tr: "Bir mühendisin analitik disiplinini sahadaki ticari deneyimle birleştiriyorum. Yaklaşık iki yıldır yükseköğretim kayıt süreçlerinde çalışıyorum: B2C huni yönetimi, saha pazarlaması, kanal ilişkileri ve performans analizi yürütüyor, 100 kişiye kadar ekiplere liderlik ediyorum. MBA eğitimimi tamamlarken trade marketing, kilit müşteri yönetimi ve iş geliştirme alanlarına yöneliyorum.",
  } as L,

  // Kısa profil (ana sayfa)
  profileShort: {
    en: [
      "My work sits where numbers meet people. In enrollment sales I have owned the journey from first contact to signed registration, and learned that a funnel only improves when the teams in the field improve with it.",
      "My engineering background shapes how I approach business problems: define the system, measure what matters, find the constraint, and fix it — then make the fix repeatable.",
    ],
    tr: [
      "Çalışmalarım rakamların insanlarla buluştuğu noktada duruyor. Kayıt satışında ilk temastan imzalı kayda kadar tüm yolculuğu yönettim ve bir huninin ancak sahadaki ekiplerle birlikte geliştiğini öğrendim.",
      "Mühendislik geçmişim iş problemlerine yaklaşımımı belirliyor: sistemi tanımla, önemli olanı ölç, darboğazı bul ve çöz — sonra çözümü tekrarlanabilir hale getir.",
    ],
  } as LList,

  // Şu an hedeflenen roller — deneyimden ayrı tutulur
  openTo: {
    en: ["Trade Marketing", "Key Account Management", "Business Development"],
    tr: ["Trade Marketing", "Kilit Müşteri Yönetimi", "İş Geliştirme"],
  } as LList,

  // Ana sayfadaki "Now / Next" ayrımı: mevcut durum ile hedef birbirine karışmasın
  now: {
    en: "Marketing & admissions in higher education · MBA in progress",
    tr: "Yükseköğretimde pazarlama ve kabul · MBA devam ediyor",
  } as L,
  next: {
    en: "Trade marketing, key account management, business development",
    tr: "Trade marketing, kilit müşteri yönetimi, iş geliştirme",
  } as L,

  // ── İLETİŞİM ── (yalnızca kamuya açık paylaşmak istediklerini yaz)
  email: "", // ör. "emir@ornek.com"
  linkedin: "", // ör. "https://www.linkedin.com/in/kullanici"
  location: { en: "", tr: "" } as L, // ör. { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" }
  // CV dosyasını public/ klasörüne koy: ör. "/cv/emir-seyisoglu-cv.pdf". Boşsa "View Résumé" Deneyim sayfasına gider.
  cvUrl: "",
  // Portre: public/portrait.jpg olarak ekle ve buraya "/portrait.jpg" yaz. Boşken monogram gösterilir.
  portrait: "",
  // İletişim formu: Formspree (formspree.io) gibi bir servisten aldığın endpoint. Boşsa form e-posta uygulamasını açar.
  formEndpoint: "",
};

// ── HAKKIMDA ───────────────────────────────────────────────────────────
export type AboutSection = { id: string; title: L; body: LList; draft?: boolean };

export const about: AboutSection[] = [
  {
    id: "who",
    title: { en: "Who I Am", tr: "Ben Kimim" },
    body: {
      en: [
        "I am an engineer who found his place in business. I am drawn to questions that sit between analysis and people: why customers choose what they choose, how a commercial system can be made to perform better, and how strategy becomes something a team can actually execute.",
      ],
      tr: [
        "İş dünyasında kendine yer bulmuş bir mühendisim. Analiz ile insan arasında duran sorular ilgimi çekiyor: müşteriler neden seçtiklerini seçer, ticari bir sistem nasıl daha iyi performans gösterir ve strateji bir ekibin gerçekten uygulayabileceği bir şeye nasıl dönüşür.",
      ],
    },
  },
  {
    id: "journey",
    title: { en: "My Professional Journey", tr: "Profesyonel Yolculuğum" },
    body: {
      en: [
        "My foundation is an engineering degree, where I learned to break complex problems into systems, variables and constraints.",
        "I then moved into higher-education enrollment, working across the commercial chain — from generating demand and running field marketing to managing channel relationships and analysing funnel performance — while leading teams of up to 100 people.",
        "Today I am completing an MBA to add a strategic and financial layer to that operational experience, and preparing for my next step in trade marketing, key account management and business development.",
      ],
      tr: [
        "Temelim mühendislik eğitimi; burada karmaşık problemleri sistemlere, değişkenlere ve kısıtlara ayırmayı öğrendim.",
        "Ardından yükseköğretim kayıt alanına geçtim ve ticari zincirin tamamında çalıştım: talep yaratmaktan saha pazarlamasına, kanal ilişkilerinden huni performansının analizine kadar — 100 kişiye kadar ekiplere liderlik ederek.",
        "Bugün bu operasyonel deneyime stratejik ve finansal bir katman eklemek için MBA eğitimimi tamamlıyor, trade marketing, kilit müşteri yönetimi ve iş geliştirme alanındaki bir sonraki adımıma hazırlanıyorum.",
      ],
    },
  },
  {
    id: "think",
    title: { en: "How I Think", tr: "Nasıl Düşünürüm" },
    body: {
      en: [
        "Start from the system, not the symptom. Before proposing a fix I want to see the whole flow — inputs, conversion points, constraints — and where value is actually lost.",
        "Use frameworks as tools, not as answers. SWOT, Porter or STP are useful when they sharpen a decision; I try to end every analysis with a clear recommendation and what it would change.",
        "Test against reality. The field is the best feedback loop: if a strategy cannot be explained to the person executing it, it is not finished yet.",
      ],
      tr: [
        "Belirtiden değil, sistemden başla. Bir çözüm önermeden önce tüm akışı — girdileri, dönüşüm noktalarını, kısıtları — ve değerin gerçekte nerede kaybolduğunu görmek isterim.",
        "Çerçeveleri cevap olarak değil, araç olarak kullan. SWOT, Porter veya STP bir kararı netleştirdiğinde değerlidir; her analizi net bir öneri ve neyi değiştireceğiyle bitirmeye çalışırım.",
        "Gerçeklikle test et. Saha en iyi geri bildirim döngüsüdür: bir strateji onu uygulayacak kişiye anlatılamıyorsa henüz bitmemiştir.",
      ],
    },
  },
  {
    // Değerler envanterinin sonuçlarıyla doğrulayıp draft: false yap
    id: "values",
    draft: true,
    title: { en: "My Values", tr: "Değerlerim" },
    body: {
      en: [
        "Integrity — numbers reported as they are, not as we wish they were.",
        "Ownership — if I lead it, I am accountable for the result.",
        "Curiosity — every market and every customer can teach something new.",
        "Respect for the field — the people executing a plan deserve to understand it.",
      ],
      tr: [
        "Dürüstlük — rakamlar olmasını istediğimiz gibi değil, oldukları gibi raporlanır.",
        "Sahiplenme — liderlik ettiğim işin sonucundan ben sorumluyum.",
        "Merak — her pazar ve her müşteri yeni bir şey öğretir.",
        "Sahaya saygı — planı uygulayan insanlar onu anlamayı hak eder.",
      ],
    },
  },
  {
    id: "drives",
    draft: true,
    title: { en: "What Drives Me", tr: "Beni Ne Harekete Geçirir" },
    body: {
      en: [
        "Seeing an analysis turn into a decision, and a decision turn into measurable change. I am motivated by work where thinking and doing are connected.",
      ],
      tr: [
        "Bir analizin karara, bir kararın ölçülebilir bir değişime dönüştüğünü görmek. Düşünmenin ve yapmanın birbirine bağlı olduğu işler beni motive eder.",
      ],
    },
  },
  {
    id: "vision",
    title: { en: "Long-Term Vision", tr: "Uzun Vadeli Vizyon" },
    body: {
      en: [
        "In the long run I want to work at the intersection of strategy and brand building — helping businesses grow with clarity, and eventually building brands of my own.",
      ],
      tr: [
        "Uzun vadede strateji ile marka inşasının kesiştiği noktada çalışmak istiyorum — işletmelerin netlikle büyümesine yardımcı olmak ve zamanla kendi markalarımı kurmak.",
      ],
    },
  },
];

// ── ENVANTERLER (Kişilik · Değerler · Meslek) ──────────────────────────
// Sonuçlarını girdiğinde draft: false yap. Yalnızca paylaşmak istediğin kısmı yaz.
export type Inventory = {
  id: string;
  kind: L; // ör. Personality
  name: string; // ör. "Big Five (IPIP-NEO)", "CliftonStrengths", "Holland RIASEC"
  provider?: string;
  date?: string;
  summary: L;
  traits: LList; // öne çıkan sonuçlar
  atWork?: L; // iş hayatında nasıl görünüyor
  draft?: boolean;
};

export const inventories: Inventory[] = [
  {
    id: "personality",
    draft: true,
    kind: { en: "Personality", tr: "Kişilik" },
    name: "—",
    summary: { en: "Add the result summary of your personality inventory.", tr: "Kişilik envanteri sonuç özetini ekle." },
    traits: { en: ["Trait 1", "Trait 2", "Trait 3"], tr: ["Özellik 1", "Özellik 2", "Özellik 3"] },
  },
  {
    id: "values",
    draft: true,
    kind: { en: "Values", tr: "Değerler" },
    name: "—",
    summary: { en: "Add the result summary of your values inventory.", tr: "Değerler envanteri sonuç özetini ekle." },
    traits: { en: ["Value 1", "Value 2", "Value 3"], tr: ["Değer 1", "Değer 2", "Değer 3"] },
  },
  {
    id: "career",
    draft: true,
    kind: { en: "Career interests", tr: "Meslek ilgileri" },
    name: "—",
    summary: { en: "Add the result summary of your career inventory.", tr: "Meslek envanteri sonuç özetini ekle." },
    traits: { en: ["Interest 1", "Interest 2", "Interest 3"], tr: ["İlgi 1", "İlgi 2", "İlgi 3"] },
  },
];

// ── VİZYON ─────────────────────────────────────────────────────────────
export const vision = {
  horizons: [
    {
      key: "short" as const,
      span: { en: "0–2 years", tr: "0–2 yıl" } as L,
      title: { en: "Build commercial depth", tr: "Ticari derinlik kazanmak" } as L,
      points: {
        en: [
          "Move into trade marketing, key account management or business development.",
          "Complete the MBA and apply its tools to real commercial decisions.",
          "Publish a growing library of strategic case studies.",
        ],
        tr: [
          "Trade marketing, kilit müşteri yönetimi veya iş geliştirme rolüne geçmek.",
          "MBA'i tamamlamak ve araçlarını gerçek ticari kararlarda uygulamak.",
          "Büyüyen bir stratejik vaka çalışması kütüphanesi yayımlamak.",
        ],
      } as LList,
    },
    {
      key: "medium" as const,
      span: { en: "3–5 years", tr: "3–5 yıl" } as L,
      title: { en: "Lead strategy and brands", tr: "Strateji ve markalara liderlik etmek" } as L,
      points: {
        en: [
          "Take on responsibility for brand management and commercial growth.",
          "Work on strategy and consulting-style problems across categories and markets.",
        ],
        tr: [
          "Marka yönetimi ve ticari büyüme sorumluluğu üstlenmek.",
          "Farklı kategori ve pazarlarda strateji ve danışmanlık niteliğinde problemler üzerinde çalışmak.",
        ],
      } as LList,
    },
    {
      key: "long" as const,
      span: { en: "5+ years", tr: "5+ yıl" } as L,
      title: { en: "Build meaningful brands", tr: "Anlamlı markalar inşa etmek" } as L,
      points: {
        en: [
          "Help businesses grow with strategic clarity.",
          "Develop brands of my own, built on real customer insight.",
        ],
        tr: [
          "İşletmelerin stratejik netlikle büyümesine katkı sağlamak.",
          "Gerçek müşteri içgörüsüne dayanan kendi markalarımı geliştirmek.",
        ],
      } as LList,
    },
  ],

  manifesto: [
    {
      title: { en: "Think in systems.", tr: "Sistemlerle düşün." },
      body: {
        en: "Every result is produced by a system. Understand the system and the result stops being a mystery.",
        tr: "Her sonuç bir sistem tarafından üretilir. Sistemi anla; sonuç bir gizem olmaktan çıkar.",
      },
    },
    {
      title: { en: "Strategy is a choice.", tr: "Strateji bir seçimdir." },
      body: {
        en: "A plan that does everything is not a strategy. Clarity comes from deciding what not to do.",
        tr: "Her şeyi yapan bir plan strateji değildir. Netlik, neyi yapmayacağına karar vermekten gelir.",
      },
    },
    {
      title: { en: "Evidence before opinion.", tr: "Önce kanıt, sonra fikir." },
      body: {
        en: "Data does not replace judgement, but judgement without data is a guess.",
        tr: "Veri muhakemenin yerini tutmaz; ama verisiz muhakeme bir tahmindir.",
      },
    },
    {
      title: { en: "Execution is part of strategy.", tr: "Uygulama stratejinin parçasıdır." },
      body: {
        en: "If the people in the field cannot act on it, the strategy is not finished.",
        tr: "Sahadaki insanlar ona göre hareket edemiyorsa strateji henüz bitmemiştir.",
      },
    },
    {
      title: { en: "Build meaningfully.", tr: "Anlamlı inşa et." },
      body: {
        en: "Growth is worth pursuing when it creates real value — for customers, for teams, and for the business.",
        tr: "Büyüme; müşteri, ekip ve işletme için gerçek değer yarattığında peşinden gitmeye değer.",
      },
    },
  ] as { title: L; body: L }[],
};
