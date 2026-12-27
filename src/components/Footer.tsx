import Link from "next/link";
import { Mail } from "lucide-react";
import { getRoutes, SITE, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  SpotifyIcon,
  UpworkIcon,
} from "./BrandIcons";

export function Footer({ locale }: { locale: Locale }) {
  const routes = getRoutes(locale);
  const t = PROFILE[locale];
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-[#05070d]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link
              href={routes.home}
              className="inline-flex items-center gap-1.5 text-lg tracking-tight"
            >
              <span className="font-mono text-sm font-semibold text-[#ff4d6d]">
                {"//"}
              </span>
              <span className="font-bold text-white">{SITE.firstName}</span>
              <span className="font-light text-zinc-400">{SITE.lastName}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              {t.footer.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-zinc-500">
              {SITE.location}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t.footer.pagesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href={routes.home} className="transition hover:text-white">
                  {locale === "tr" ? "Ana Sayfa" : "Home"}
                </Link>
              </li>
              <li>
                <Link href={routes.about} className="transition hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={routes.projects}
                  className="transition hover:text-white"
                >
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href={routes.contact}
                  className="transition hover:text-white"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t.footer.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={SITE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <UpworkIcon className="h-3.5 w-3.5" />
                  <span>Upwork</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.spotifyProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <SpotifyIcon className="h-3.5 w-3.5" />
                  <span>Spotify</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#ff4d6d]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "tr" ? "E-posta" : "Email"}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. {t.footer.rights}
          </p>
          <p className="font-mono text-zinc-500">{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
