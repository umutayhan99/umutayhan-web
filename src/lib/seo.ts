import type { Metadata } from "next";
import { SITE, type Locale } from "@/data/site";
import type { ProjectItem } from "@/data/projects";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Umut Ayhan — Backend Developer & Data Analyst",
};

export const TWITTER_IMAGE = "/twitter-image";

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildBaseMetadata(locale: Locale): Metadata {
  const isEn = locale === "en";
  return {
    metadataBase: new URL(SITE.baseUrl),
    title: {
      default: isEn
        ? "Umut Ayhan | Backend Developer & Data Analyst"
        : "Umut Ayhan | Backend Geliştirici & Veri Analisti (Python, Django, SQL)",
      template: "%s | Umut Ayhan",
    },
    description: isEn
      ? "Backend architecture, Python/Django systems, and SQL/PostgreSQL data automation projects by Umut Ayhan."
      : "Python, Django, SQL ve PostgreSQL odaklı yazılım geliştirme, backend mimarisi ve veri analizi/otomasyon projelerim.",
    keywords: [
      "Umut Ayhan",
      "umutayhan99",
      "Backend Developer",
      "Backend Geliştirici",
      "Data Analyst",
      "Veri Analisti",
      "Python",
      "Django",
      "SQL",
      "PostgreSQL",
      "Supabase",
      "Kithue",
      "Mersin",
      "Kayseri",
    ],
    authors: [{ name: SITE.name, url: SITE.baseUrl }],
    creator: SITE.name,
    publisher: SITE.name,
    verification: {
      google:
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
        "CwAVImklApNzUHWfRsAq1iHpbvphHFw9brz13Uoftdw",
    },
    openGraph: {
      type: "website",
      locale: isEn ? "en_US" : "tr_TR",
      alternateLocale: [isEn ? "tr_TR" : "en_US"],
      url: isEn ? "/en" : "/",
      siteName: SITE.name,
      title: isEn
        ? "Umut Ayhan | Backend Developer & Data Analyst"
        : "Umut Ayhan | Backend Geliştirici & Veri Analisti",
      description: isEn
        ? "Backend architecture, Python/Django systems, and SQL/PostgreSQL data automation projects."
        : "Python, Django, SQL ve PostgreSQL ile geliştirdiğim backend sistemleri ve veri otomasyon araçları.",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: isEn
        ? "Umut Ayhan | Backend Developer & Data Analyst"
        : "Umut Ayhan | Backend Geliştirici & Veri Analisti",
      description: isEn
        ? "Backend architecture, Python/Django systems, and SQL/PostgreSQL data automation projects."
        : "Python, Django, SQL ve PostgreSQL ile geliştirdiğim backend sistemleri ve veri otomasyon araçları.",
      images: [TWITTER_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  locale,
  canonicalPath,
  trPath,
  enPath,
  includeXDefault = false,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  locale: Locale;
  canonicalPath: string;
  trPath: string;
  enPath: string;
  includeXDefault?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle || (title ? `${title} | Umut Ayhan` : SITE.name);
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        tr: trPath,
        en: enPath,
        ...(includeXDefault ? { "x-default": trPath } : {}),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: locale === "en" ? "en_US" : "tr_TR",
      alternateLocale: [locale === "en" ? "tr_TR" : "en_US"],
      url: canonicalPath,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [TWITTER_IMAGE],
    },
  };
}

export function buildRootEntityGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE.baseUrl}/#person`,
        name: SITE.name,
        alternateName: ["umutayhan99", "Umut Ayhan Developer"],
        url: SITE.baseUrl,
        email: `mailto:${SITE.email}`,
        image: `${SITE.baseUrl}${SITE.portraitPath}`,
        jobTitle: "Backend Developer & Data Analyst",
        description:
          "Management Information Systems undergraduate at Mersin University focused on Python, SQL, PostgreSQL, Django backend development, and data automation.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kayseri",
          addressCountry: "TR",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Mersin University",
        },
        sameAs: [
          SITE.links.github,
          SITE.links.linkedin,
          SITE.links.upwork,
          SITE.links.instagram,
          SITE.links.spotifyProfile,
          SITE.links.kithue,
        ],
        knowsAbout: [
          "Python",
          "Django",
          "SQL",
          "PostgreSQL",
          "Supabase",
          "SQLite",
          "Data Analysis",
          "Automation",
          "C",
          "C++",
          "C#",
          "REST API",
          "Row Level Security",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.baseUrl}/#website`,
        url: SITE.baseUrl,
        name: "Umut Ayhan",
        alternateName: "umutayhan99",
        inLanguage: ["tr", "en"],
        publisher: {
          "@id": `${SITE.baseUrl}/#person`,
        },
      },
    ],
  };
}

export function buildProfilePageJsonLd(locale: Locale, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE.baseUrl}${path}`,
    inLanguage: locale,
    name: `${SITE.name} — ${locale === "tr" ? "Profil ve Portföy" : "Profile & Portfolio"}`,
    mainEntity: {
      "@id": `${SITE.baseUrl}/#person`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.baseUrl}${item.path}`,
    })),
  };
}

export function buildSoftwareSourceCodeJsonLd(
  project: ProjectItem,
  locale: Locale,
  path: string,
) {
  const data = project.locales[locale];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: data.title,
    description: data.summary,
    url: `${SITE.baseUrl}${path}`,
    codeRepository: project.repoUrl,
    programmingLanguage: project.techStack.slice(0, 4),
    inLanguage: locale,
    author: {
      "@id": `${SITE.baseUrl}/#person`,
    },
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}
