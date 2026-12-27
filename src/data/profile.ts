import type { Locale } from "./site";

export interface ExpertiseItem {
  id: "backend" | "data" | "security";
  code: string;
  title: string;
  description: string;
}

export interface TechGroup {
  label: string;
  items: string[];
}

export interface CertificateItem {
  issuer: string;
  title: string;
  date: string;
}

export interface TrackItem {
  code: string;
  priority: string;
  title: string;
  description: string;
  stack: string[];
}

export interface ProfileContent {
  meta: {
    homeTitle: string;
    homeDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    projectsTitle: string;
    projectsDesc: string;
    contactTitle: string;
    contactDesc: string;
  };
  nav: {
    about: string;
    expertise: string;
    projects: string;
    contact: string;
  };
  hero: {
    status: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    cardRole: string;
    cardSub: string;
    cardTag: string;
  };
  aboutSummary: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    linkLabel: string;
  };
  expertise: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ExpertiseItem[];
    matrixTitle: string;
    techMatrix: TechGroup[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allLink: string;
    filters: {
      all: string;
      backend: string;
      data: string;
    };
    liveBadge: string;
    featuredBadge: string;
    viewDetails: string;
    pageEyebrow: string;
    pageTitle: string;
    pageSubtitle: string;
    backToAll: string;
    problemLabel: string;
    solutionLabel: string;
    architectureLabel: string;
    stackLabel: string;
    setupLabel: string;
    previewLabel: string;
    relatedTitle: string;
    openLive: string;
    viewSource: string;
    copy: string;
    copied: string;
  };
  beyondCode: {
    eyebrow: string;
    title: string;
    subtitle: string;
    instagram: {
      label: string;
      handle: string;
      description: string;
      cta: string;
    };
    spotify: {
      label: string;
      title: string;
      description: string;
      cta: string;
      embedNote: string;
    };
  };
  contactCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    moreContact: string;
    emailLabel: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
    stats: { label: string; value: string }[];
    quickLinksLabel: string;
    storyTitle: string;
    storyParagraphs: string[];
    tracksEyebrow: string;
    tracksTitle: string;
    tracks: TrackItem[];
    experienceEyebrow: string;
    experienceTitle: string;
    experience: {
      role: string;
      organization: string;
      period: string;
      bullets: string[];
    };
    educationEyebrow: string;
    educationTitle: string;
    education: {
      school: string;
      degree: string;
      period: string;
      gpaLabel: string;
      gpaValue: string;
      courseworkLabel: string;
      coursework: string;
    };
    languagesLabel: string;
    languages: string[];
    certsEyebrow: string;
    certsTitle: string;
    certificates: CertificateItem[];
    cvEyebrow: string;
    cvTitle: string;
    cvNote: string;
    downloadLabel: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    directTitle: string;
    emailLabel: string;
    responseLabel: string;
    responseValue: string;
    locationLabel: string;
    topicsTitle: string;
    topics: string[];
    socialsTitle: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    submitLabel: string;
    helperNote: string;
    preparedNotice: string;
  };
  footer: {
    tagline: string;
    pagesTitle: string;
    linksTitle: string;
    rights: string;
    builtWith: string;
  };
}

export const PROFILE: Record<Locale, ProfileContent> = {
  tr: {
    meta: {
      homeTitle:
        "Umut Ayhan | Backend Geliştirici & Veri Analisti (Python, Django, SQL)",
      homeDesc:
        "Python, Django, SQL ve PostgreSQL odaklı yazılım geliştirme, backend mimarisi ve veri analizi/otomasyon projelerim.",
      aboutTitle: "Hakkımda",
      aboutDesc:
        "Umut Ayhan — Mersin Üniversitesi YBS öğrencisi. Backend geliştirme, veri analizi, eğitim, deneyim, sertifikalar ve indirilebilir CV'ler.",
      projectsTitle: "Projeler",
      projectsDesc:
        "Kithue, Django E-Commerce, Django Tweet App ve Python veri/otomasyon araçlarımın teknik detayları.",
      contactTitle: "İletişim",
      contactDesc:
        "Backend geliştirme ve veri analizi iş fırsatları ya da proje iş birlikleri için doğrudan ulaşın.",
    },
    nav: {
      about: "Hakkımda",
      expertise: "Uzmanlık",
      projects: "Projeler",
      contact: "İletişim",
    },
    hero: {
      status: "Backend & Veri rollerine açığım",
      headlineStart: "Ölçeklenebilir ",
      headlineAccent: "backend ve veri odaklı sistemler",
      headlineEnd: " geliştiriyorum.",
      lead: "Ben Umut Ayhan. Python, Django, SQL ve PostgreSQL ile güvenilir arka uç mimarileri, gerçek zamanlı katalog platformları ve otomatik veri işleme araçları kuruyorum.",
      primaryCta: "İletişime geç",
      secondaryCta: "Projeleri incele",
      cardRole: "MIS Undergraduate",
      cardSub: "Backend & Data Analysis",
      cardTag: "SYS // ONLINE",
    },
    aboutSummary: {
      eyebrow: "HAKKIMDA",
      title: "Veri analizi ve Python backend ekseninde çalışıyorum.",
      paragraphs: [
        "Kayseri çıkışlı, Mersin Üniversitesi Yönetim Bilişim Sistemleri son sınıf lisans öğrencisiyim. İlk önceliğim SQL, PostgreSQL ve Python ile veri analizi ve otomasyon; ikinci önceliğim Django tabanlı güvenli backend geliştirme.",
        "Kithue'yu Supabase (PostgreSQL + RLS) ve GitHub Actions otomasyonuyla sıfırdan canlıya aldım. İŞKUR Gençlik Programı'nda 9 ay kurumsal BT operasyon ve veri yedekleme disiplini edindim; Upwork üzerinden de veri ve web otomasyon çözümleri sunuyorum.",
      ],
      linkLabel: "Hakkımda devamı",
    },
    expertise: {
      eyebrow: "UZMANLIK",
      title: "Odak alanlarım",
      subtitle:
        "Yazılım mühendisliği temelleriyle veri odaklı otomasyon disiplinini tek çizgide birleştiriyorum.",
      cards: [
        {
          id: "backend",
          code: "01",
          title: "Backend Geliştirme",
          description:
            "Python ve Django ile MVT mimarisi, ORM veri modelleme, oturum yönetimi, kimlik doğrulama ve REST API entegrasyonları geliştiriyorum.",
        },
        {
          id: "data",
          code: "02",
          title: "Veri Analizi & Otomasyon",
          description:
            "SQL, Pandas, NumPy ve BeautifulSoup4 ile canlı veri çekme, temizleme, çok boyutlu filtreleme ve zaman damgalı CSV raporlama hatları kuruyorum.",
        },
        {
          id: "security",
          code: "03",
          title: "Veritabanı & Güvenlik",
          description:
            "PostgreSQL (Supabase) ve SQLite üzerinde ilişkisel şema tasarımı, salt okunur RLS politikaları, CSP başlıkları ve Fernet/SHA-256 şifreleme uyguluyorum.",
        },
      ],
      matrixTitle: "TEKNOLOJİ MATRİSİ",
      techMatrix: [
        {
          label: "Diller",
          items: [
            "Python",
            "SQL",
            "C",
            "C++",
            "C#",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Java (Temel)",
          ],
        },
        {
          label: "Backend & Web",
          items: [
            "Django 6.0",
            "Django ORM",
            "MVT Mimarisi",
            "REST API (Requests)",
            "Tailwind CSS",
            "Bootstrap 5",
            "Tkinter",
          ],
        },
        {
          label: "Veri & Otomasyon",
          items: [
            "Pandas",
            "NumPy",
            "Matplotlib",
            "BeautifulSoup4",
            "Selenium",
            "Multithreading",
            "JSON / CSV Pipeline",
            "Jupyter Notebook",
            "Excel",
          ],
        },
        {
          label: "Veritabanı & Güvenlik",
          items: [
            "PostgreSQL (Supabase)",
            "SQLite",
            "İlişkisel Tasarım",
            "Row Level Security (RLS)",
            "CSP",
            "Fernet / SHA-256",
          ],
        },
        {
          label: "Araçlar & Yayın",
          items: [
            "Git",
            "GitHub",
            "GitHub Actions",
            "Vercel",
            "VS Code",
            "PyCharm",
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: "PROJELER",
      title: "Seçili çalışmalar",
      subtitle:
        "Canlı platformlardan backend CRUD sistemlerine ve Python veri otomasyon araçlarına kadar geliştirdiğim projeler.",
      allLink: "Tüm projeler",
      filters: {
        all: "Tümü",
        backend: "Backend",
        data: "Veri & Otomasyon",
      },
      liveBadge: "Canlı",
      featuredBadge: "Öne Çıkan",
      viewDetails: "İncele",
      pageEyebrow: "PROJE ARŞİVİ",
      pageTitle: "Tüm projeler",
      pageSubtitle:
        "Her projede problemi, mimari yaklaşımı, kullanılan teknolojileri ve yerel kurulum adımlarını paylaştım.",
      backToAll: "Tüm projelere dön",
      problemLabel: "Problem",
      solutionLabel: "Çözüm Yaklaşımım",
      architectureLabel: "Mimari & Öne Çıkanlar",
      stackLabel: "Teknoloji Yığını",
      setupLabel: "Kurulum Komutları",
      previewLabel: "Kod Kesiti",
      relatedTitle: "Diğer projeler",
      openLive: "Canlı demoyu aç",
      viewSource: "GitHub deposu",
      copy: "Kopyala",
      copied: "Kopyalandı",
    },
    beyondCode: {
      eyebrow: "KOD DIŞINDA",
      title: "Ekran başında olmadığımda",
      subtitle:
        "Kodun dışındaki kişisel paylaşımlarım ve dinleme listelerim.",
      instagram: {
        label: "INSTAGRAM",
        handle: "@umutayhan99",
        description:
          "Kişisel güncellemeler ve günlük kareler için Instagram profilime uğrayabilirsin.",
        cta: "Instagram'da takip et",
      },
      spotify: {
        label: "SPOTIFY",
        title: "Çalışırken ve yolda ne dinliyorum?",
        description:
          "Odaklanma ve günlük dinleme listelerim Spotify profilimde.",
        cta: "Spotify profilini aç",
        embedNote: "Çalma listesi ID'si eklendiğinde gömülü oynatıcı otomatik açılır.",
      },
    },
    contactCta: {
      eyebrow: "İLETİŞİM",
      title: "Bir rol ya da proje için konuşalım mı?",
      description:
        "Backend geliştirme, veri analizi ve Python otomasyon alanlarındaki fırsatlara açığım. Doğrudan e-posta gönderebilir veya iletişim formunu kullanabilirsin.",
      primaryCta: "E-posta gönder",
      moreContact: "İletişim sayfası",
      emailLabel: "E-posta",
    },
    aboutPage: {
      eyebrow: "HAKKIMDA",
      title: "Umut Ayhan",
      lead: "Mersin Üniversitesi Yönetim Bilişim Sistemleri son sınıf lisans öğrencisiyim. SQL, PostgreSQL ve Python ile veri analizi/otomasyon üretiyor; Django ile güvenli backend sistemleri geliştiriyorum.",
      stats: [
        { label: "Konum", value: "Kayseri, TR" },
        { label: "Ana Odak", value: "Veri & Backend" },
        { label: "Canlı Proje", value: "Kithue" },
        { label: "İngilizce", value: "B2 Seviye" },
      ],
      quickLinksLabel: "Hızlı bağlantılar",
      storyTitle: "Kısaca ben",
      storyParagraphs: [
        "Çalışma çizgim net: birinci önceliğim SQL, PostgreSQL ve Python ile veri analizi ve süreç otomasyonu; ikinci önceliğim Django 6.0 ve ilişkisel veri tabanlarıyla güvenli backend geliştirme. Karmaşık görünen veriyi sorgulanabilir, düzenli ve doğrudan işe yarayan çıktılara dönüştürmeyi seviyorum.",
        "Canlıya aldığım Kithue projesinde Supabase (PostgreSQL + REST API), 8 renk × 6 lig çok boyutlu filtreleme, salt okunur Row Level Security (RLS), katı CSP başlıkları ve 3 günlük zamanlanmış GitHub Actions otomasyonunu sıfırdan kurdum. E-ticaret ve mikroblog tarafında ise Django ORM, oturum yönetimi, parola hashleme ve owner-only CRUD yapıları geliştirdim.",
        "İŞKUR Gençlik Programı'nda 9 ay boyunca kurumsal iş istasyonları, zamanlanmış yedeklemeler, veri bütünlüğü ve Excel tabanlı operasyonel takip süreçlerinde aktif rol aldım. Şu anda tam zamanlı junior fırsatların yanında Upwork üzerinden de veri ve otomasyon işleri alıyorum.",
      ],
      tracksEyebrow: "ODAK KULVARLARIM",
      tracksTitle: "Neler üzerinde yoğunlaşıyorum?",
      tracks: [
        {
          code: "01",
          priority: "ÖNCELİK // 01",
          title: "Veri Analizi & Otomasyon",
          description:
            "Canlı REST API verilerini JSON'dan zaman damgalı günlük CSV raporlarına çeviren hatlar, HTML crawler/scraping araçları, veri temizleme ve PostgreSQL üzerinde gerçek zamanlı filtreleme platformları geliştiriyorum.",
          stack: [
            "SQL",
            "PostgreSQL",
            "Python",
            "Pandas",
            "NumPy",
            "BeautifulSoup4",
            "REST API → CSV",
            "Excel",
          ],
        },
        {
          code: "02",
          priority: "ÖNCELİK // 02",
          title: "Python Backend Geliştirme",
          description:
            "Django 6.0 MVT mimarisiyle ilişkisel veri modelleme, sepet/sipariş akışları, hash tabanlı kimlik doğrulama, owner-only CRUD yetki kontrolleri ve RLS/CSP/Fernet odaklı güvenli arka uçlar kuruyorum.",
          stack: [
            "Python 3.12",
            "Django 6.0",
            "Django ORM",
            "SQLite",
            "Auth & Sessions",
            "RLS & CSP",
            "Fernet / SHA-256",
            "GitHub Actions",
          ],
        },
      ],
      experienceEyebrow: "DENEYİM",
      experienceTitle: "Kurumsal tecrübe",
      experience: {
        role: "Sistem ve BT Operasyon Destek Sorumlusu",
        organization: "İŞKUR Gençlik Programı",
        period: "Ekim 2025 – Haziran 2026 (9 Ay)",
        bullets: [
          "Kurumsal iş istasyonları, donanım ve temel yazılım sistemlerinde kurulum, güncelleme, teknik sorun giderme ve kök neden analizi yürüterek birimler arası iş akışı sürekliliğini sağladım.",
          "Kritik sistem verilerinin zamanlanmış yedeklemelerini takip ettim ve uç nokta güvenlik yazılımlarının uyumunu koruyarak veri bütünlüğünü güvence altına aldım.",
          "Bilgisayar laboratuvarları ve idari birimlerde donanım yükseltmeleri gerçekleştirdim; Excel ve Office araçlarıyla operasyonel takip ve durum raporlaması yaptım.",
        ],
      },
      educationEyebrow: "EĞİTİM & DİLLER",
      educationTitle: "Akademik arka plan",
      education: {
        school: "Mersin Üniversitesi",
        degree: "Yönetim Bilişim Sistemleri (Lisans)",
        period: "Eylül 2023 – Haziran 2027 (Beklenen)",
        gpaLabel: "Genel Not Ortalaması (GNO)",
        gpaValue: "3.50 / 4.00",
        courseworkLabel: "İlgili Dersler",
        coursework:
          "Algoritmalar ve Veri Yapıları, Nesne Yönelimli Programlama (C, C++, C#, Java), İlişkisel Veri Tabanı Sistemleri (SQL), Yazılım Mühendisliği, Web Uygulama Geliştirme, Veri Analizi ve Raporlama, Sistem Analizi ve Tasarımı",
      },
      languagesLabel: "Diller",
      languages: ["Türkçe (Ana Dil)", "İngilizce (B2 - Orta Üstü)"],
      certsEyebrow: "SERTİFİKALAR",
      certsTitle: "Eğitim ve sertifikalar",
      certificates: [
        {
          issuer: "Cisco",
          title: "Introduction to Cybersecurity",
          date: "Şubat 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Güvenlik Duvarına Giriş",
          date: "Mayıs 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Yapay Zekaya Giriş",
          date: "Şubat 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Topluluk Önünde Konuşma ve Etkili Sunum Teknikleri",
          date: "Ocak 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Bilgi Teknolojilerine Giriş",
          date: "Aralık 2025",
        },
        {
          issuer: "OİB",
          title: "Otomotiv Yaz Kampı",
          date: "Temmuz 2025",
        },
        {
          issuer: "MEB",
          title: "Yapay Zekâ Uygulamaları Geliştirme ve Uyum Eğitimi",
          date: "Mayıs 2025",
        },
        {
          issuer: "BTK Akademi",
          title: "Etkili İletişim Stratejileri",
          date: "Nisan 2024",
        },
        {
          issuer: "MEB",
          title: "Bilgisayar İşletmenliği",
          date: "Şubat 2024",
        },
      ],
      cvEyebrow: "İNDİRİLEBİLİR CV",
      cvTitle: "Özgeçmiş sürümleri (PDF)",
      cvNote:
        "Web güvenliği için bu kopyalardan kişisel telefon numaram çıkarılmıştır. Doğrudan iletişim için e-posta veya LinkedIn kullanabilirsin.",
      downloadLabel: "PDF İndir",
    },
    contactPage: {
      eyebrow: "İLETİŞİM",
      title: "Bağlantı kuralım",
      lead: "Backend geliştirme, veri analizi veya Python otomasyon projeleri için bana doğrudan yazabilirsin. Genelde 24–48 saat içinde dönüş yapıyorum.",
      directTitle: "Doğrudan iletişim",
      emailLabel: "E-posta adresi",
      responseLabel: "Yanıt süresi",
      responseValue: "24–48 saat",
      locationLabel: "Konum",
      topicsTitle: "Görüşebileceğimiz konular",
      topics: [
        "Python / Django backend geliştirme pozisyonları",
        "Veri analizi (SQL, Python, PostgreSQL) ve raporlama rolleri",
        "Otomasyon, web scraping veya REST API entegrasyon projeleri",
        "Açık kaynak iş birlikleri ve teknik geri bildirimler",
      ],
      socialsTitle: "Platformlar",
      formTitle: "Hızlı mesaj oluştur",
      formSubtitle:
        "Form sunucuya veri göndermez; alanları doldurduğunda hazır bir e-posta taslağı açar.",
      fields: {
        name: "Adın",
        namePlaceholder: "Adın Soyadın",
        email: "E-posta adresin",
        emailPlaceholder: "ornek@domain.com",
        subject: "Konu",
        subjectPlaceholder: "İş fırsatı / Proje iş birliği",
        message: "Mesajın",
        messagePlaceholder: "Kısaca rol veya proje detaylarını yazabilirsin...",
      },
      submitLabel: "E-posta taslağını aç",
      helperNote: "Gizlilik notu: Kişisel telefon numaram sitede paylaşılmamaktadır.",
      preparedNotice: "E-posta istemcin hazır taslakla açıldı. Açılmadıysa yukarıdan e-posta adresimi kopyalayabilirsin.",
    },
    footer: {
      tagline:
        "Python, Django, SQL ve PostgreSQL ile backend sistemleri ve veri otomasyon araçları geliştiriyorum.",
      pagesTitle: "Sayfalar",
      linksTitle: "Bağlantılar",
      rights: "Tüm hakları saklıdır.",
      builtWith: "Next.js & Tailwind CSS v4",
    },
  },
  en: {
    meta: {
      homeTitle: "Umut Ayhan | Backend Developer & Data Analyst",
      homeDesc:
        "Software engineering, backend architecture, and data analysis/automation projects built with Python, Django, SQL, and PostgreSQL.",
      aboutTitle: "About",
      aboutDesc:
        "Umut Ayhan — MIS Undergraduate at Mersin University. Backend engineering, data analytics, experience, education, certifications, and CV downloads.",
      projectsTitle: "Projects",
      projectsDesc:
        "Technical breakdowns for Kithue, Django E-Commerce, Django Tweet App, and Python data automation utilities.",
      contactTitle: "Contact",
      contactDesc:
        "Reach out for backend development and data analyst opportunities or automation collaborations.",
    },
    nav: {
      about: "About",
      expertise: "Expertise",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      status: "Open to Backend & Data roles",
      headlineStart: "Building scalable ",
      headlineAccent: "backend & data-driven systems",
      headlineEnd: ".",
      lead: "I'm Umut Ayhan. I build reliable backend architectures, real-time catalog platforms, and automated data pipelines with Python, Django, SQL, and PostgreSQL.",
      primaryCta: "Get in touch",
      secondaryCta: "Explore projects",
      cardRole: "MIS Undergraduate",
      cardSub: "Backend & Data Analysis",
      cardTag: "SYS // ONLINE",
    },
    aboutSummary: {
      eyebrow: "ABOUT",
      title: "Focused on data analysis and Python backend systems.",
      paragraphs: [
        "I am a final-year Management Information Systems undergraduate at Mersin University, based in Kayseri. My primary track is data analysis and automation with SQL, PostgreSQL, and Python; my secondary track is secure Django backend development.",
        "I shipped Kithue from scratch with Supabase (PostgreSQL + RLS) and scheduled GitHub Actions. Alongside 9 months of institutional IT operations and backup discipline, I take on data and automation projects via Upwork.",
      ],
      linkLabel: "Read more about me",
    },
    expertise: {
      eyebrow: "EXPERTISE",
      title: "Core focus areas",
      subtitle:
        "Combining software engineering fundamentals with data-driven automation.",
      cards: [
        {
          id: "backend",
          code: "01",
          title: "Backend Development",
          description:
            "Building MVT web systems, ORM data models, session workflows, authentication, and REST API integrations with Python and Django.",
        },
        {
          id: "data",
          code: "02",
          title: "Data Analysis & Automation",
          description:
            "Creating extraction, cleaning, multi-dimensional filtering, and timestamped CSV reporting pipelines with SQL, Pandas, NumPy, and BeautifulSoup4.",
        },
        {
          id: "security",
          code: "03",
          title: "Databases & Security",
          description:
            "Designing relational schemas on PostgreSQL (Supabase) and SQLite hardened with read-only RLS policies, CSP headers, and Fernet/SHA-256 encryption.",
        },
      ],
      matrixTitle: "TECH MATRIX",
      techMatrix: [
        {
          label: "Languages",
          items: [
            "Python",
            "SQL",
            "C",
            "C++",
            "C#",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Java (Basic)",
          ],
        },
        {
          label: "Backend & Web",
          items: [
            "Django 6.0",
            "Django ORM",
            "MVT Architecture",
            "REST API (Requests)",
            "Tailwind CSS",
            "Bootstrap 5",
            "Tkinter",
          ],
        },
        {
          label: "Data & Automation",
          items: [
            "Pandas",
            "NumPy",
            "Matplotlib",
            "BeautifulSoup4",
            "Selenium",
            "Multithreading",
            "JSON / CSV Pipeline",
            "Jupyter Notebook",
            "Excel",
          ],
        },
        {
          label: "Database & Security",
          items: [
            "PostgreSQL (Supabase)",
            "SQLite",
            "Relational Design",
            "Row Level Security (RLS)",
            "CSP",
            "Fernet / SHA-256",
          ],
        },
        {
          label: "Tools & Hosting",
          items: [
            "Git",
            "GitHub",
            "GitHub Actions",
            "Vercel",
            "VS Code",
            "PyCharm",
          ],
        },
      ],
    },
    projectsSection: {
      eyebrow: "PROJECTS",
      title: "Selected work",
      subtitle:
        "From live production catalogs to authenticated Django CRUD systems and Python automation utilities.",
      allLink: "All projects",
      filters: {
        all: "All",
        backend: "Backend",
        data: "Data & Automation",
      },
      liveBadge: "Live",
      featuredBadge: "Featured",
      viewDetails: "Inspect",
      pageEyebrow: "PROJECT ARCHIVE",
      pageTitle: "All projects",
      pageSubtitle:
        "Each case study documents the problem, architectural approach, tech stack, and local setup commands.",
      backToAll: "Back to all projects",
      problemLabel: "Problem",
      solutionLabel: "Approach",
      architectureLabel: "Architecture Highlights",
      stackLabel: "Tech Stack",
      setupLabel: "Setup Commands",
      previewLabel: "Code Snippet",
      relatedTitle: "More projects",
      openLive: "Open live demo",
      viewSource: "GitHub repository",
      copy: "Copy",
      copied: "Copied",
    },
    beyondCode: {
      eyebrow: "BEYOND CODE",
      title: "When I'm away from the terminal",
      subtitle: "Personal updates and music rotation outside engineering.",
      instagram: {
        label: "INSTAGRAM",
        handle: "@umutayhan99",
        description:
          "Follow personal updates and everyday snapshots on Instagram.",
        cta: "Follow on Instagram",
      },
      spotify: {
        label: "SPOTIFY",
        title: "What's playing during focus sessions?",
        description:
          "Check out my focus and daily playlists on my Spotify profile.",
        cta: "Open Spotify profile",
        embedNote:
          "Adding a playlist ID enables an embedded dark Spotify player here.",
      },
    },
    contactCta: {
      eyebrow: "CONTACT",
      title: "Have a role or project in mind?",
      description:
        "I'm open to backend development, data analyst, and Python automation opportunities. Send a direct email or use the quick message form.",
      primaryCta: "Send email",
      moreContact: "Contact page",
      emailLabel: "Email",
    },
    aboutPage: {
      eyebrow: "ABOUT",
      title: "Umut Ayhan",
      lead: "Final-year Management Information Systems undergraduate at Mersin University. I build data analysis and automation pipelines with SQL, PostgreSQL, and Python, alongside secure Django backends.",
      stats: [
        { label: "Location", value: "Kayseri, TR" },
        { label: "Core Focus", value: "Data & Backend" },
        { label: "Live Project", value: "Kithue" },
        { label: "English", value: "B2 Level" },
      ],
      quickLinksLabel: "Quick links",
      storyTitle: "Snapshot",
      storyParagraphs: [
        "My focus is split cleanly into two tracks: first, data analysis and automation with SQL, PostgreSQL, and Python; second, secure backend development with Django 6.0 and relational databases. I enjoy turning messy raw data into structured, queryable, and immediately useful outputs.",
        "For Kithue—live in production on Vercel—I wired up Supabase (PostgreSQL + REST API), an 8-color × 6-league real-time filter matrix, read-only Row Level Security (RLS), strict CSP headers, and a 3-day scheduled GitHub Actions workflow. On the Django side, I built full MVT e-commerce and microblogging apps featuring password hashing, sessions, and owner-only CRUD guards.",
        "During 9 months in the İŞKUR Youth Program, I handled institutional workstations, scheduled backups, endpoint security compliance, and Excel operational tracking. Alongside full-time junior opportunities, I also take on data and web automation work on Upwork.",
      ],
      tracksEyebrow: "CORE FOCUS TRACKS",
      tracksTitle: "What I prioritize",
      tracks: [
        {
          code: "01",
          priority: "TRACK // 01",
          title: "Data Analysis & Automation",
          description:
            "Building REST API-to-CSV reporting pipelines, recursive HTML crawlers, data cleaning scripts, and real-time PostgreSQL filtering platforms.",
          stack: [
            "SQL",
            "PostgreSQL",
            "Python",
            "Pandas",
            "NumPy",
            "BeautifulSoup4",
            "REST API → CSV",
            "Excel",
          ],
        },
        {
          code: "02",
          priority: "TRACK // 02",
          title: "Python Backend Development",
          description:
            "Developing Django 6.0 MVT applications with relational ORM schemas, cart/order flows, hashed authentication, owner-only CRUD permissions, and RLS/CSP/Fernet security controls.",
          stack: [
            "Python 3.12",
            "Django 6.0",
            "Django ORM",
            "SQLite",
            "Auth & Sessions",
            "RLS & CSP",
            "Fernet / SHA-256",
            "GitHub Actions",
          ],
        },
      ],
      experienceEyebrow: "EXPERIENCE",
      experienceTitle: "Institutional experience",
      experience: {
        role: "Systems & IT Operations Support Specialist",
        organization: "İŞKUR Youth Program",
        period: "Oct 2025 – Jun 2026 (9 Months)",
        bullets: [
          "Managed installation, software updates, technical troubleshooting, and root-cause analysis across institutional workstations and core systems to maintain cross-departmental continuity.",
          "Oversaw scheduled backups of critical system data and maintained endpoint security software compliance to safeguard data integrity.",
          "Executed hardware upgrades across labs and administrative units while supporting operational tracking and reporting with Excel and Office tools.",
        ],
      },
      educationEyebrow: "EDUCATION & LANGUAGES",
      educationTitle: "Academic background",
      education: {
        school: "Mersin University",
        degree: "B.Sc. in Management Information Systems",
        period: "Sep 2023 – Jun 2027 (Expected)",
        gpaLabel: "Cumulative GPA",
        gpaValue: "3.50 / 4.00",
        courseworkLabel: "Relevant Coursework",
        coursework:
          "Algorithms & Data Structures, Object-Oriented Programming (C, C++, C#, Java), Relational Database Systems (SQL), Software Engineering, Web Application Development, Data Analysis & Reporting, Systems Analysis & Design",
      },
      languagesLabel: "Languages",
      languages: ["Turkish (Native)", "English (B2 - Upper-Intermediate)"],
      certsEyebrow: "CERTIFICATIONS",
      certsTitle: "Verified training & certificates",
      certificates: [
        {
          issuer: "Cisco",
          title: "Introduction to Cybersecurity",
          date: "Feb 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Güvenlik Duvarına Giriş",
          date: "May 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Yapay Zekaya Giriş",
          date: "Feb 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Topluluk Önünde Konuşma ve Etkili Sunum Teknikleri",
          date: "Jan 2026",
        },
        {
          issuer: "BTK Akademi",
          title: "Bilgi Teknolojilerine Giriş",
          date: "Dec 2025",
        },
        {
          issuer: "OİB",
          title: "Otomotiv Yaz Kampı",
          date: "Jul 2025",
        },
        {
          issuer: "MEB",
          title: "Yapay Zekâ Uygulamaları Geliştirme ve Uyum Eğitimi",
          date: "May 2025",
        },
        {
          issuer: "BTK Akademi",
          title: "Etkili İletişim Stratejileri",
          date: "Apr 2024",
        },
        {
          issuer: "MEB",
          title: "Bilgisayar İşletmenliği",
          date: "Feb 2024",
        },
      ],
      cvEyebrow: "DOWNLOADABLE CV",
      cvTitle: "Resume editions (PDF)",
      cvNote:
        "Personal phone number is redacted from public web copies. Reach out via email or LinkedIn for direct contact.",
      downloadLabel: "Download PDF",
    },
    contactPage: {
      eyebrow: "CONTACT",
      title: "Let's connect",
      lead: "Feel free to reach out about backend development, data analyst roles, or Python automation projects. Typical reply time is 24–48 hours.",
      directTitle: "Direct contact",
      emailLabel: "Email address",
      responseLabel: "Response SLA",
      responseValue: "24–48 hours",
      locationLabel: "Location",
      topicsTitle: "Good topics to reach out about",
      topics: [
        "Python / Django backend development roles",
        "Data analysis (SQL, Python, PostgreSQL) & reporting roles",
        "Automation, web scraping, or REST API integration work",
        "Open-source collaboration and technical feedback",
      ],
      socialsTitle: "Profiles",
      formTitle: "Compose quick message",
      formSubtitle:
        "No backend tracking—submitting opens your default mail client with a pre-filled draft.",
      fields: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@domain.com",
        subject: "Subject",
        subjectPlaceholder: "Role opportunity / Collaboration",
        message: "Message",
        messagePlaceholder: "Share a brief overview of the role or project...",
      },
      submitLabel: "Open email draft",
      helperNote: "Privacy note: Personal phone number is intentionally hidden on the web.",
      preparedNotice:
        "Your mail client has been triggered with a pre-filled draft. If it didn't open, copy the email address above.",
    },
    footer: {
      tagline:
        "Building backend systems and data automation pipelines with Python, Django, SQL, and PostgreSQL.",
      pagesTitle: "Pages",
      linksTitle: "Links",
      rights: "All rights reserved.",
      builtWith: "Next.js & Tailwind CSS v4",
    },
  },
};
