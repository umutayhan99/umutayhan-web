export type Locale = "tr" | "en";

export const SITE = {
  name: "Umut Ayhan",
  firstName: "Umut",
  lastName: "Ayhan",
  location: "Kayseri, Türkiye",
  email: "umut.ayhan944@gmail.com",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://umutayhan-web.vercel.app",
  portraitPath: "/images/umut-ayhan.jpg",
  handles: {
    github: "@umutayhan99",
    linkedin: "in/umut-ayhan",
    instagram: "@umutayhan99",
  },
  links: {
    github: "https://github.com/umutayhan99",
    linkedin: "https://www.linkedin.com/in/umut-ayhan/",
    upwork: "https://www.upwork.com/freelancers/~0171d407245c16de1f",
    instagram: "https://www.instagram.com/umutayhan99/",
    spotifyProfile:
      "https://open.spotify.com/user/f6ez9cuv0glsn4dx3s5127o6a?si=b4099237439347ce",
    kithue: "https://kithue.vercel.app",
  },
  spotifyPlaylistId: "",
  cvFiles: {
    tr: [
      {
        id: "backend-tr",
        label: "Backend CV",
        subtitle: "Python, Django, SQL & C/C++/C#",
        href: "/cv/Umut_Ayhan_Backend_CV_TR.pdf",
        fileName: "Umut_Ayhan_Backend_CV_TR.pdf",
      },
      {
        id: "data-tr",
        label: "Veri Analizi CV",
        subtitle: "SQL, Python & PostgreSQL",
        href: "/cv/Umut_Ayhan_Veri_Analizi_CV_TR.pdf",
        fileName: "Umut_Ayhan_Veri_Analizi_CV_TR.pdf",
      },
    ],
    en: [
      {
        id: "backend-en",
        label: "Backend Developer CV",
        subtitle: "Python, Django, SQL & C/C++/C#",
        href: "/cv/Umut_Ayhan_Backend_Developer_CV_EN.pdf",
        fileName: "Umut_Ayhan_Backend_Developer_CV_EN.pdf",
      },
      {
        id: "data-en",
        label: "Data Analysis CV",
        subtitle: "SQL, Python & PostgreSQL",
        href: "/cv/Umut_Ayhan_Data_Analysis_CV_EN.pdf",
        fileName: "Umut_Ayhan_Data_Analysis_CV_EN.pdf",
      },
    ],
  },
} as const;

export function getRoutes(locale: Locale) {
  if (locale === "en") {
    return {
      home: "/en",
      about: "/en/about",
      expertise: "/en#expertise",
      projects: "/en/projects",
      projectDetail: (slug: string) => `/en/projects/${slug}`,
      contact: "/en/contact",
    };
  }
  return {
    home: "/",
    about: "/hakkimda",
    expertise: "/#uzmanlik",
    projects: "/projeler",
    projectDetail: (slug: string) => `/projeler/${slug}`,
    contact: "/iletisim",
  };
}

const SLUG_PATTERN = /^[a-z0-9-]+$/;
const SPOTIFY_PLAYLIST_ID_PATTERN = /^[A-Za-z0-9]{10,40}$/;

export function getSafeSpotifyEmbedUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let candidate = trimmed;
  if (trimmed.startsWith("https://open.spotify.com/playlist/")) {
    const afterPrefix = trimmed.slice("https://open.spotify.com/playlist/".length);
    candidate = afterPrefix.split(/[/?#]/)[0] || "";
  }

  if (!SPOTIFY_PLAYLIST_ID_PATTERN.test(candidate)) {
    return null;
  }

  return `https://open.spotify.com/embed/playlist/${candidate}?utm_source=generator&theme=0`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const normalized = pathname.trim();
  if (!normalized.startsWith("/") || normalized.startsWith("//") || normalized.includes("\\")) {
    return target === "en" ? "/en" : "/";
  }

  const clean = normalized.replace(/\/+$/, "") || "/";

  if (target === "en") {
    if (clean === "/") return "/en";
    if (clean === "/hakkimda" || clean === "/en/about") return "/en/about";
    if (clean === "/projeler" || clean === "/en/projects") return "/en/projects";
    if (clean === "/iletisim" || clean === "/en/contact") return "/en/contact";
    if (clean.startsWith("/projeler/")) {
      const slug = clean.slice("/projeler/".length);
      return SLUG_PATTERN.test(slug) ? `/en/projects/${slug}` : "/en/projects";
    }
    if (clean.startsWith("/en/projects/")) {
      const slug = clean.slice("/en/projects/".length);
      return SLUG_PATTERN.test(slug) ? `/en/projects/${slug}` : "/en/projects";
    }
    return "/en";
  }

  if (clean === "/en" || clean === "/") return "/";
  if (clean === "/en/about" || clean === "/hakkimda") return "/hakkimda";
  if (clean === "/en/projects" || clean === "/projeler") return "/projeler";
  if (clean === "/en/contact" || clean === "/iletisim") return "/iletisim";
  if (clean.startsWith("/en/projects/")) {
    const slug = clean.slice("/en/projects/".length);
    return SLUG_PATTERN.test(slug) ? `/projeler/${slug}` : "/projeler";
  }
  if (clean.startsWith("/projeler/")) {
    const slug = clean.slice("/projeler/".length);
    return SLUG_PATTERN.test(slug) ? `/projeler/${slug}` : "/projeler";
  }
  return "/";
}
