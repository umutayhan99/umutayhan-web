import type { Locale } from "./site";

export type ProjectCategory = "backend" | "data";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLocalizedContent {
  title: string;
  shortTag: string;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  setupLabel: string;
}

export interface ProjectItem {
  slug: string;
  featured: boolean;
  categories: ProjectCategory[];
  year: string;
  repoUrl: string;
  liveUrl?: string;
  entryFile: string;
  techStack: string[];
  setupCommands: string[];
  previewSnippet: string;
  previewLanguage: string;
  locales: Record<Locale, ProjectLocalizedContent>;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "kithue",
    featured: true,
    categories: ["backend", "data"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/kithue",
    liveUrl: "https://kithue.vercel.app",
    entryFile: "supabase/schema.sql",
    techStack: [
      "PostgreSQL",
      "Supabase REST API",
      "JavaScript",
      "HTML5",
      "Tailwind CSS",
      "GitHub Actions",
      "Vercel",
      "RLS & CSP",
    ],
    setupCommands: [
      "git clone https://github.com/umutayhan99/kithue.git",
      "cd kithue",
      "# Configure Supabase project URL & public anon key",
      "# Open index.html via Live Server or deploy to Vercel",
    ],
    previewLanguage: "sql",
    previewSnippet: `-- Read-only public policy (Supabase PostgreSQL RLS)
ALTER TABLE public.jerseys ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-only catalog access"
  ON public.jerseys
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Multi-dimensional filter: color x league x retro archive`,
    locales: {
      tr: {
        title: "Kithue",
        shortTag: "CANLI // KATALOG",
        tagline:
          "PostgreSQL ve Supabase REST API ile gerçek zamanlı çok boyutlu futbol formaları kataloğu.",
        summary:
          "8 renk matrisi, 6 lig, takım ve retro arşiv boyutlarında anlık filtreleme sunan, sayfa yenilemesiz çift dilli (TR/EN) canlı web platformu.",
        problem:
          "Farklı liglere, sezonlara ve renk paletlerine dağılmış futbol forması arşivlerini hızlı, güvenli ve ek sunucu maliyeti olmadan sorgulanabilir hale getirmem gerekiyordu.",
        solution:
          "Supabase (PostgreSQL + REST API) arka ucunu Vercel üzerinde statik ön yüzle birleştirdim. Salt okunur Row Level Security (RLS), katı Content Security Policy (CSP), HTTPS bağlantı doğrulaması ve HTML sanitization ile güvenliği sıkılaştırdım; 3 günlük zamanlanmış GitHub Actions iş akışıyla veri tabanının kesintisiz aktif kalmasını otomatikleştirdim.",
        architectureHighlights: [
          "8 renk matrisi, 6 lig, takım ve retro arşiv kategorileri arasında gerçek zamanlı çok boyutlu filtreleme.",
          "Salt okunur PostgreSQL RLS politikaları, katı CSP başlıkları, HTTPS doğrulaması ve HTML sanitization.",
          "Sayfa yenilemesi gerektirmeyen çift dilli (TR/EN) arayüz ve hızlı istemci tarafı durum yönetimi.",
          "Ücretsiz katman veritabanının uykuya geçmesini önleyen 3 günlük zamanlanmış GitHub Actions keep-alive otomasyonu.",
        ],
        metrics: [
          { label: "Filtre Matrisi", value: "8 Renk × 6 Lig" },
          { label: "Dil Desteği", value: "TR / EN" },
          { label: "Otomasyon", value: "3 Günlük Cron" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Kithue",
        shortTag: "LIVE // CATALOG",
        tagline:
          "Real-time multi-dimensional football jersey catalog powered by PostgreSQL and Supabase REST API.",
        summary:
          "Production web platform supporting instant filtering across an 8-color matrix, 6 leagues, team, and retro archive categories with a reload-free bilingual (TR/EN) UI.",
        problem:
          "Football jersey archives scattered across leagues, eras, and color schemes needed a fast, secure, and zero-overhead way to query and explore without maintaining a heavy backend server.",
        solution:
          "Paired a Supabase (PostgreSQL + REST API) backend with a Vercel-hosted front end. Hardened security with read-only Row Level Security (RLS), strict Content Security Policy (CSP), HTTPS link validation, and HTML sanitization, while keeping database continuity automated with a 3-day scheduled GitHub Actions workflow.",
        architectureHighlights: [
          "Real-time multi-dimensional filtering across an 8-color matrix, 6 leagues, team, and retro archive categories.",
          "Hardened with read-only PostgreSQL RLS policies, strict CSP headers, HTTPS validation, and HTML sanitization.",
          "Reload-free bilingual (TR/EN) interface with responsive Tailwind CSS layout.",
          "Automated 3-day scheduled GitHub Actions keep-alive workflow to maintain database availability.",
        ],
        metrics: [
          { label: "Filter Matrix", value: "8 Colors × 6 Leagues" },
          { label: "Localization", value: "TR / EN" },
          { label: "Automation", value: "3-Day Cron" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "django-ecommerce-app",
    featured: true,
    categories: ["backend"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/django-ecommerce-app",
    entryFile: "store/models.py",
    techStack: [
      "Python 3.12",
      "Django 6.0",
      "SQLite",
      "Django ORM",
      "Bootstrap 5",
      "Sessions & Auth",
    ],
    setupCommands: [
      "git clone https://github.com/umutayhan99/django-ecommerce-app.git",
      "cd django-ecommerce-app",
      "pip install django",
      "python manage.py migrate && python manage.py runserver",
    ],
    previewLanguage: "python",
    previewSnippet: `# Core MVT relational flow (Category -> Product -> Order)
from django.contrib.auth.hashers import make_password, check_password

def register_customer(name, email, raw_password):
    return Customer.objects.create(
        name=name,
        email=email,
        password=make_password(raw_password),
    )

# Session-backed cart + checkout order persistence`,
    locales: {
      tr: {
        title: "Django E-Ticaret Web Uygulaması",
        shortTag: "BACKEND // MVT",
        tagline:
          "Kategori filtreleme, oturum tabanlı sepet ve sipariş yönetimi içeren uçtan uca Django MVT platformu.",
        summary:
          "Python 3.12 ve Django 6.0 kullanarak ilişkisel veri tabanı modeli, güvenli parola hashleme ve özelleştirilmiş yönetim paneliyle geliştirdiğim e-ticaret uygulaması.",
        problem:
          "Bir e-ticaret akışının ürün keşfinden sepet yönetimine ve sipariş kaydına kadar tüm backend katmanlarını harici SaaS olmadan tek bir ilişkisel mimaride kurmam gerekiyordu.",
        solution:
          "Category, Product, Customer ve Order tablolarından oluşan ilişkisel şemayı Django ORM ile tasarladım. Oturum (session) tabanlı alışveriş sepeti, make_password / check_password parola hashleme ve özelleştirilmiş Django Admin yönetim paneliyle uçtan uca çalışan bir MVT uygulaması ürettim.",
        architectureHighlights: [
          "Category, Product, Customer ve Order modelleri arasında kurgulanmış ilişkisel veri tabanı şeması.",
          "Oturum (session) tabanlı sepet durumu ve dinamik kategori bazlı ürün filtreleme.",
          "make_password ve check_password ile parola hashleme tabanlı kayıt/giriş/çıkış akışları.",
          "Kategori, ürün ve sipariş süreçlerini hızlandıran özelleştirilmiş Django Admin arayüzü.",
        ],
        metrics: [
          { label: "Mimari", value: "Django MVT" },
          { label: "Çekirdek Model", value: "4 İlişkisel Tablo" },
          { label: "Kimlik Doğrulama", value: "Hash + Session" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Django E-Commerce Web Application",
        shortTag: "BACKEND // MVT",
        tagline:
          "End-to-end Django MVT store with category filtering, session cart, and order management.",
        summary:
          "Full-cycle backend web application built with Python 3.12 and Django 6.0 featuring relational ORM modeling, password-hashed customer auth, and a customized admin panel.",
        problem:
          "Needed to implement a complete e-commerce flow—from product discovery and cart state to order persistence—within a clean, self-contained relational backend architecture.",
        solution:
          "Designed a relational schema covering Category, Product, Customer, and Order entities with Django ORM. Built dynamic category filtering, session-backed cart management, make_password/check_password authentication, and a customized Django Admin console.",
        architectureHighlights: [
          "Normalized relational schema linking Category, Product, Customer, and Order tables via Django ORM.",
          "Dynamic category-based filtering and session-backed shopping cart / checkout flow.",
          "Password-hashed customer authentication (make_password / check_password) for signup, login, and logout.",
          "Customized Django Admin interface tailored for catalog and order tracking.",
        ],
        metrics: [
          { label: "Architecture", value: "Django MVT" },
          { label: "Core Schema", value: "4 Relational Tables" },
          { label: "Security", value: "Hash + Sessions" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "django-tweet-app",
    featured: true,
    categories: ["backend"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/django-tweet-app",
    entryFile: "tweetapp/views.py",
    techStack: [
      "Python",
      "Django 6.0",
      "SQLite",
      "Django Auth",
      "ModelForm",
      "Class-Based Views",
    ],
    setupCommands: [
      "git clone https://github.com/umutayhan99/django-tweet-app.git",
      "cd django-tweet-app",
      "pip install django",
      "python manage.py migrate && python manage.py runserver",
    ],
    previewLanguage: "python",
    previewSnippet: `from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect

@login_required(login_url="/login")
def delete_tweet(request, id):
    tweet = get_object_or_404(Tweet, pk=id)
    if request.user == tweet.username:
        tweet.delete()
    return redirect("tweetapp:listtweet")`,
    locales: {
      tr: {
        title: "Django Tweet App",
        shortTag: "BACKEND // AUTH CRUD",
        tagline:
          "Kimlik doğrulama ve içerik sahibi yetki kontrolüne sahip mikroblog CRUD platformu.",
        summary:
          "Django Auth, UserCreationForm, CreateView ve @login_required yapılarıyla güvenli kullanıcı kaydı, oturum yönetimi ve sahip bazlı silme yetkilendirmesi sunan web uygulaması.",
        problem:
          "Çok kullanıcılı bir içerik akışında yetkisiz veri oluşturma veya başka kullanıcının kaydını silme riskini sunucu tarafında kesin olarak engellemem gerekiyordu.",
        solution:
          "UserCreationForm ve CreateView ile standart Django kimlik doğrulama akışını kurdum. Tüm kritik uç noktaları @login_required ile korudum, silme işlemlerini yalnızca içerik sahibine açtım ve Form / ModelForm cleaned_data doğrulamasıyla veri bütünlüğünü sağladım.",
        architectureHighlights: [
          "UserCreationForm ve CreateView ile güvenli kullanıcı kaydı ve oturum yönetimi.",
          "@login_required korumalı uç noktalar ve yalnızca içerik sahibine (owner-only) açık silme yetkisi.",
          "Django Form ve ModelForm cleaned_data mekanizmasıyla sunucu taraflı girdi doğrulama.",
          "SQLite üzerinde ilişkisel kullanıcı–gönderi eşleşmesi ve temiz URL yönlendirmesi.",
        ],
        metrics: [
          { label: "Yetkilendirme", value: "Owner-Only CRUD" },
          { label: "Doğrulama", value: "ModelForm" },
          { label: "Çatı", value: "Django 6.0" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Django Tweet App",
        shortTag: "BACKEND // AUTH CRUD",
        tagline:
          "Authenticated microblogging CRUD platform with strict owner-only authorization controls.",
        summary:
          "Web application leveraging Django Auth, UserCreationForm, CreateView, and @login_required for secure user registration, session handling, and owner-scoped deletion.",
        problem:
          "Multi-user content feeds must strictly prevent unauthenticated writes and unauthorized cross-user deletions at the server layer.",
        solution:
          "Implemented registration and session workflows with UserCreationForm and CreateView, guarded mutating routes with @login_required, enforced owner-only deletion checks, and validated all payloads via Form/ModelForm cleaned_data.",
        architectureHighlights: [
          "Standardized signup and session flows using UserCreationForm and CreateView.",
          "@login_required route guards with strict owner-only delete authorization.",
          "Server-side input validation through Django Form and ModelForm cleaned_data.",
          "Relational user-to-post mapping persisted in SQLite.",
        ],
        metrics: [
          { label: "Authorization", value: "Owner-Only CRUD" },
          { label: "Validation", value: "ModelForm" },
          { label: "Framework", value: "Django 6.0" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "doviz-takip-otomasyonu",
    featured: false,
    categories: ["data"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/Doviz-Takip-Otomasyonu",
    entryFile: "main.py",
    techStack: ["Python", "REST API", "Requests", "JSON", "CSV", "Datetime"],
    setupCommands: [
      "git clone https://github.com/umutayhan99/Doviz-Takip-Otomasyonu.git",
      "cd Doviz-Takip-Otomasyonu",
      "pip install requests",
      "python main.py",
    ],
    previewLanguage: "python",
    previewSnippet: `import csv, requests
from datetime import datetime

resp = requests.get("https://open.er-api.com/v6/latest/TRY", timeout=10)
rates = resp.json()["rates"]
snapshot = {
    "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    "USD_TRY": round(1 / rates["USD"], 4),
    "EUR_TRY": round(1 / rates["EUR"], 4),
    "GBP_TRY": round(1 / rates["GBP"], 4),
}`,
    locales: {
      tr: {
        title: "Döviz Takip Otomasyonu",
        shortTag: "VERİ // PIPELINE",
        tagline:
          "Canlı REST API döviz verilerini zaman damgalı günlük CSV raporlarına dönüştüren Python otomasyonu.",
        summary:
          "open.er-api.com REST API'sinden USD, EUR ve GBP bazlı canlı TRY kurlarını JSON olarak çeken, parite dönüşümlerini hesaplayan ve yerel arşive yapılandırılmış günlük CSV olarak yazan veri hattı.",
        problem:
          "Günlük döviz hareketlerini manuel takip etmek zaman kaybettiriyor ve analiz için tarih damgalı, tutarlı bir yerel veri arşivi oluşmuyordu.",
        solution:
          "Requests ile canlı REST API verisini çeken, ters parite dönüşümlerini otomatik hesaplayan ve datetime damgasıyla günlük CSV raporlarına dönüştürerek yerel rapor klasörüne arşivleyen hafif bir Python veri hattı kodladım.",
        architectureHighlights: [
          "open.er-api.com üzerinden canlı TRY bazlı USD, EUR ve GBP JSON veri tüketimi.",
          "Otomatik parite hesaplama ve tutarlı ondalık yuvarlama mantığı.",
          "Zaman damgalı, analiz araçlarına doğrudan aktarılabilir günlük CSV çıktı formatı.",
          "Düşük bağımlılıkla görev zamanlayıcı veya cron üzerinde çalışmaya uygun yapı.",
        ],
        metrics: [
          { label: "Kaynak", value: "REST API (JSON)" },
          { label: "Çıktı", value: "Günlük CSV" },
          { label: "Para Birimi", value: "USD / EUR / GBP" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Exchange Rate Tracking Automation",
        shortTag: "DATA // PIPELINE",
        tagline:
          "Python data pipeline converting live REST API FX rates into timestamped daily CSV reports.",
        summary:
          "Automated reporting utility consuming live TRY-based USD, EUR, and GBP JSON data from open.er-api.com, computing parity conversions, and archiving structured daily CSV snapshots locally.",
        problem:
          "Tracking daily currency shifts manually is error-prone and leaves no consistent, timestamped historical dataset ready for downstream analysis.",
        solution:
          "Built a lightweight Python extraction pipeline using Requests and Datetime that pulls live JSON rates, calculates exact parity conversions, and writes structured daily CSV reports into a local archive.",
        architectureHighlights: [
          "Live TRY-based USD, EUR, and GBP consumption from the open.er-api.com REST API.",
          "Automated parity inversion and rounding logic for clean reporting values.",
          "Timestamped daily CSV archive ready for Excel, Pandas, or SQL ingestion.",
          "Minimal dependency footprint suitable for scheduled cron execution.",
        ],
        metrics: [
          { label: "Source", value: "REST API (JSON)" },
          { label: "Output", value: "Daily CSV" },
          { label: "Currencies", value: "USD / EUR / GBP" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "website-crawler",
    featured: false,
    categories: ["data"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/Website-Crawler",
    entryFile: "crawler.py",
    techStack: ["Python", "Requests", "BeautifulSoup4", "HTML Parsing"],
    setupCommands: [
      "git clone https://github.com/umutayhan99/Website-Crawler.git",
      "cd Website-Crawler",
      "pip install requests beautifulsoup4",
      "python crawler.py",
    ],
    previewLanguage: "python",
    previewSnippet: `found_links = set()

def crawl(url):
    response = requests.get(url, timeout=10)
    soup = BeautifulSoup(response.text, "html.parser")
    for link in soup.find_all("a", href=True):
        href = link.get("href").split("#")[0]
        if target_url in href and href not in found_links:
            found_links.add(href)
            crawl(href)`,
    locales: {
      tr: {
        title: "Website Crawler",
        shortTag: "VERİ // SCRAPING",
        tagline:
          "HTML bağlantılarını özyinelemeli tarayarak tekilleştirilmiş URL envanteri çıkaran Python aracı.",
        summary:
          "Requests ve BeautifulSoup4 kullanarak hedef alan adı altındaki iç bağlantıları özyinelemeli gezen, parça/gürültü bağlantılarını temizleyen ve tekrar eden kayıtları eleyen veri toplama betiği.",
        problem:
          "Büyük web sitelerinde kırık yolları veya tüm iç sayfa ağacını manuel olarak listelemek pratik değildi; aynı URL'lerin döngüye girmeden ayıklanması gerekiyordu.",
        solution:
          "BeautifulSoup4 ile HTML `<a>` etiketlerini ayrıştıran, `#` fragment gürültüsünü temizleyen ve küme (set) veri yapısıyla döngüleri engelleyerek tekilleştirilmiş bir alan adı envanteri üreten özyinelemeli tarayıcı geliştirdim.",
        architectureHighlights: [
          "Requests + BeautifulSoup4 ile hızlı HTML DOM ayrıştırma ve bağlantı keşfi.",
          "Döngüye girmeyi önleyen set tabanlı tekilleştirme (deduplication) mekanizması.",
          "Fragment (#) ve hedef dışı dış bağlantı gürültüsünün otomatik filtrelenmesi.",
          "Veri toplama ve teknik SEO/envanter denetimlerine temel oluşturabilecek modüler akış.",
        ],
        metrics: [
          { label: "Ayrıştırıcı", value: "BeautifulSoup4" },
          { label: "Veri Yapısı", value: "Set Deduplication" },
          { label: "Kapsam", value: "Recursive Domain" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Website Crawler",
        shortTag: "DATA // SCRAPING",
        tagline:
          "Recursive HTML domain crawler extracting a cleaned, deduplicated URL inventory.",
        summary:
          "Python extraction script powered by Requests and BeautifulSoup4 that traverses internal domain links recursively, strips link noise, and outputs unique discovered URLs.",
        problem:
          "Auditing internal page hierarchies manually is slow, and naive crawlers loop infinitely on duplicate paths or anchor fragments.",
        solution:
          "Engineered a recursive HTML crawler using BeautifulSoup4 that parses anchor tags, strips fragment identifiers, enforces target-domain scoping, and deduplicates URLs via a Python set.",
        architectureHighlights: [
          "Requests + BeautifulSoup4 HTML parsing for clean anchor link extraction.",
          "Set-based deduplication to avoid infinite traversal loops.",
          "Automatic filtering of anchor fragments (#) and out-of-scope external links.",
          "Reusable foundation for site inventory audits and scraping pipelines.",
        ],
        metrics: [
          { label: "Parser", value: "BeautifulSoup4" },
          { label: "Structure", value: "Set Deduplication" },
          { label: "Scope", value: "Recursive Domain" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "subdomain-lister",
    featured: false,
    categories: ["data"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99/Subdomain-Lister",
    entryFile: "subdomain_lister.py",
    techStack: ["Python", "Requests", "HTTP Parsing", "Wordlist Recon"],
    setupCommands: [
      "git clone https://github.com/umutayhan99/Subdomain-Lister.git",
      "cd Subdomain-Lister",
      "pip install requests",
      "python subdomain_lister.py",
    ],
    previewLanguage: "python",
    previewSnippet: `with open("subdomainlist.txt", "r", encoding="utf-8") as wordlist:
    for line in wordlist:
        word = line.strip()
        url = f"http://{word}.{target_domain}"
        response = make_request(url)
        if response:
            print(f"[DISCOVERED] {url} -> {response.status_code}")`,
    locales: {
      tr: {
        title: "Subdomain Lister",
        shortTag: "OTOMASYON // RECON",
        tagline:
          "Sözlük (wordlist) tabanlı otomatik alt alan adı keşif ve HTTP yanıt inceleme aracı.",
        summary:
          "Python Requests kullanarak verilen hedef alan adı üzerinde sözlük listesindeki alt alan adlarını yoklayan ve erişilebilir HTTP yanıtlarını düzenli biçimde raporlayan ağ otomasyon betiği.",
        problem:
          "Yetkili test veya envanter kontrollerinde bir alan adına bağlı aktif alt alan adlarını tek tek denemek verimsiz ve hata yapmaya açıktı.",
        solution:
          "Bağlantı hatalarını kontrollü yakalayan, sözlük dosyasındaki adayları hedef alan adına bağlayıp HTTP istekleri gönderen ve yalnız aktif yanıt veren uç noktaları listeleyen pratik bir keşif aracı yazdım.",
        architectureHighlights: [
          "Özelleştirilebilir wordlist tabanlı sistematik alt alan adı taraması.",
          "ConnectionError istisnalarını güvenle yakalayarak kesintisiz döngü yürütme.",
          "Doğrudan konsola yapılandırılmış aktif uç nokta ve durum çıktısı.",
          "Siber güvenlik temelleri ve yetkili ağ envanteri çalışmaları için sade yapı.",
        ],
        metrics: [
          { label: "Yöntem", value: "Wordlist Scan" },
          { label: "Protokol", value: "HTTP Requests" },
          { label: "Hata Yönetimi", value: "Resilient Loop" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Subdomain Lister",
        shortTag: "AUTOMATION // RECON",
        tagline:
          "Automated wordlist-based subdomain discovery and structured HTTP inspection utility.",
        summary:
          "Python Requests utility that iterates through a configurable wordlist to probe target subdomains and cleanly report reachable HTTP endpoints.",
        problem:
          "Checking potential subdomains manually during authorized reconnaissance or asset inventory audits is slow and inconsistent.",
        solution:
          "Wrote a focused Python scanner that combines wordlist entries with the target domain, handles connection exceptions gracefully, and logs only live HTTP responses.",
        architectureHighlights: [
          "Configurable wordlist-driven subdomain discovery workflow.",
          "Graceful exception handling so unreachable hosts never abort the scan.",
          "Clean console reporting of active endpoints and status codes.",
          "Built for cybersecurity fundamentals and authorized inventory checks.",
        ],
        metrics: [
          { label: "Method", value: "Wordlist Scan" },
          { label: "Protocol", value: "HTTP Requests" },
          { label: "Resilience", value: "Safe Exception Loop" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
  {
    slug: "secret-notes",
    featured: false,
    categories: ["backend"],
    year: "2026",
    repoUrl: "https://github.com/umutayhan99",
    entryFile: "secret_notes.py",
    techStack: [
      "Python",
      "Cryptography (Fernet)",
      "SHA-256",
      "base64",
      "Tkinter",
    ],
    setupCommands: [
      "# Clone from GitHub profile repository list",
      "pip install cryptography",
      "python secret_notes.py",
    ],
    previewLanguage: "python",
    previewSnippet: `import base64, hashlib
from cryptography.fernet import Fernet

def derive_key(master_key: str) -> bytes:
    digest = hashlib.sha256(master_key.encode("utf-8")).digest()
    return base64.urlsafe_b64encode(digest)

cipher = Fernet(derive_key(master_password))
token = cipher.encrypt(note_text.encode("utf-8"))`,
    locales: {
      tr: {
        title: "Secret Notes",
        shortTag: "GÜVENLİK // CRYPTO",
        tagline:
          "Fernet simetrik şifreleme ve SHA-256 anahtar türetmeli yerel masaüstü not yöneticisi.",
        summary:
          "Kullanıcının belirlediği ana parolayı SHA-256 ve base64 ile Fernet anahtarına dönüştürüp yerel notları şifreleyen ve çözen Tkinter tabanlı masaüstü güvenlik uygulaması.",
        problem:
          "Hassas yerel notları düz metin dosyalarında saklamak, cihaza erişen herhangi birinin veriyi doğrudan okuyabilmesi anlamına geliyordu.",
        solution:
          "cryptography.fernet simetrik şifreleme kütüphanesini SHA-256/base64 anahtar türetmeyle birleştirdim. Tkinter arayüzü üzerinden ana parola doğrulamasıyla güvenli kayıt ve şifre çözme akışı geliştirdim.",
        architectureHighlights: [
          "cryptography.fernet tabanlı doğrulanmış simetrik şifreleme (encryption/decryption).",
          "Kullanıcı parolasından SHA-256 + URL-safe base64 ile sabit boyutlu anahtar türetme.",
          "Buluta veri göndermeyen, tamamen yerel çalışan güvenli dosya saklama modeli.",
          "Hatalı ana parola ve boş girdi durumlarını yöneten sade Tkinter GUI.",
        ],
        metrics: [
          { label: "Şifreleme", value: "Fernet Symmetric" },
          { label: "Anahtar", value: "SHA-256 + Base64" },
          { label: "Çalışma Modeli", value: "Local-First GUI" },
        ],
        setupLabel: "Yerel Kurulum",
      },
      en: {
        title: "Secret Notes",
        shortTag: "SECURITY // CRYPTO",
        tagline:
          "Encrypted local desktop note manager powered by Fernet symmetric encryption and SHA-256.",
        summary:
          "Tkinter desktop utility that derives a Fernet key from a master password using SHA-256 and base64 to safely encrypt and decrypt local note files.",
        problem:
          "Storing sensitive local notes as plaintext exposes data directly if a file is read or shared unintentionally.",
        solution:
          "Combined cryptography.fernet symmetric encryption with SHA-256/base64 key derivation inside a clean Tkinter GUI, keeping all data strictly local with password-verified decryption.",
        architectureHighlights: [
          "Authenticated symmetric encryption and decryption via cryptography.fernet.",
          "Fixed-length key derivation from user passphrase using SHA-256 + URL-safe base64.",
          "Zero-cloud, local-first encrypted persistence model.",
          "Input validation and invalid-key error handling within Tkinter GUI.",
        ],
        metrics: [
          { label: "Cipher", value: "Fernet Symmetric" },
          { label: "Key Derivation", value: "SHA-256 + Base64" },
          { label: "Storage", value: "Local-First GUI" },
        ],
        setupLabel: "Quick Start",
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): ProjectItem[] {
  return PROJECTS.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
