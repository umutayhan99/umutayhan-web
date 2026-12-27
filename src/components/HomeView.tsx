import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  ExternalLink,
  Mail,
  Server,
  ShieldCheck,
} from "lucide-react";
import { getRoutes, getSafeSpotifyEmbedUrl, SITE, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";
import { SiteShell } from "./SiteShell";
import { ProjectFilterGrid } from "./ProjectFilterGrid";
import { buildProfilePageJsonLd, safeJsonLd } from "@/lib/seo";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  SpotifyIcon,
  UpworkIcon,
} from "./BrandIcons";

const expertiseIcons = {
  backend: Server,
  data: Database,
  security: ShieldCheck,
};

export function HomeView({ locale }: { locale: Locale }) {
  const t = PROFILE[locale];
  const routes = getRoutes(locale);
  const spotifyEmbedUrl = getSafeSpotifyEmbedUrl(SITE.spotifyPlaylistId);
  const profileJsonLd = buildProfilePageJsonLd(locale, routes.home);

  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(profileJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#ff1e42]/[0.11] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-1/4 h-64 w-64 rounded-full bg-[#991b1b]/[0.12] blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00d294]/30 bg-[#00d294]/[0.08] px-3.5 py-1.5 font-mono text-xs text-[#7cf2cc]">
              <span
                className="status-dot-pulse h-1.5 w-1.5 rounded-full bg-[#00d294]"
                aria-hidden="true"
              />
              <span>{t.hero.status}</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              {t.hero.headlineStart}
              <span className="text-[#ff4d6d]">{t.hero.headlineAccent}</span>
              {t.hero.headlineEnd}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {t.hero.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={routes.contact}
                className="inline-flex items-center gap-2 rounded-lg bg-[#ff1e42] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff3858] hover:shadow-[0_0_24px_rgba(255,30,66,0.38)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </Link>
              <Link
                href={routes.projects}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-[#ff1e42]/55 hover:bg-[#ff1e42]/[0.08] hover:text-white"
              >
                <Code2 className="h-4 w-4 text-[#ff4d6d]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:ml-auto lg:mr-0">
            <div className="hud-corners rounded-2xl border border-white/10 bg-[#0b0f19]/90 p-3 shadow-2xl shadow-black/60 backdrop-blur-sm">
              <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-widest text-zinc-500">
                <span className="text-[#ff4d6d]">{t.hero.cardTag}</span>
                <span>{SITE.location}</span>
              </div>

              <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#05070d]">
                <Image
                  src={SITE.portraitPath}
                  alt={SITE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 320px, 384px"
                  className="object-cover object-[50%_62%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070d]/70 via-[#05070d]/15 to-transparent"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="text-base font-semibold text-white">
                    {SITE.name}
                  </p>
                  <p className="font-mono text-xs text-[#ff4d6d]">
                    {t.hero.cardRole}
                  </p>
                  <p className="text-xs text-zinc-400">{t.hero.cardSub}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={SITE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-[#ff1e42]/55 hover:text-[#ff4d6d]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-[#ff1e42]/55 hover:text-[#ff4d6d]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.links.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Upwork"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-[#ff1e42]/55 hover:text-[#ff4d6d]"
                  >
                    <UpworkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="hakkimda" className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {t.aboutSummary.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {t.aboutSummary.title}
            </h2>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-zinc-400">
            {t.aboutSummary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="pt-2">
              <Link
                href={routes.about}
                className="group inline-flex items-center gap-1.5 font-medium text-[#ff4d6d] transition hover:text-[#ff758f]"
              >
                <span>{t.aboutSummary.linkLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id={locale === "tr" ? "uzmanlik" : "expertise"}
        className="border-b border-white/10"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {t.expertise.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {t.expertise.title}
            </h2>
            <p className="mt-3 text-zinc-400">{t.expertise.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
            {t.expertise.cards.map((card) => {
              const Icon = expertiseIcons[card.id];
              return (
                <div
                  key={card.id}
                  className="flex flex-col bg-[#05070d] p-6 transition hover:bg-[#0b0f19]"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ff1e42]/30 bg-[#ff1e42]/12 text-[#ff4d6d]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-zinc-600">
                      {`//${card.code}`}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0b0f19]/60">
            <div className="border-b border-white/10 px-5 py-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                {t.expertise.matrixTitle}
              </span>
            </div>
            <div className="divide-y divide-white/10">
              {t.expertise.techMatrix.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-3 px-5 py-4 sm:grid-cols-[180px_1fr] sm:items-center"
                >
                  <div className="font-mono text-xs font-medium text-zinc-400">
                    {row.label}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {row.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-200 transition hover:border-[#ff1e42]/45 hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projeler" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
                {t.projectsSection.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t.projectsSection.title}
              </h2>
              <p className="mt-3 text-zinc-400">{t.projectsSection.subtitle}</p>
            </div>

            <Link
              href={routes.projects}
              className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-[#ff4d6d] transition hover:text-[#ff758f]"
            >
              <span>{t.projectsSection.allLink}</span>
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ProjectFilterGrid locale={locale} />
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {t.beyondCode.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {t.beyondCode.title}
            </h2>
            <p className="mt-3 text-zinc-400">{t.beyondCode.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0f19]/80 p-6 transition hover:border-[#ff1e42]/55">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#ff4d6d]">
                    <InstagramIcon className="h-4 w-4" />
                    {t.beyondCode.instagram.label}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    social // personal
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                  {t.beyondCode.instagram.handle}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                  {t.beyondCode.instagram.description}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <a
                  href={SITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#ff1e42]/40 bg-[#ff1e42]/12 px-4 py-2 text-sm font-medium text-[#ff8fa3] transition hover:border-[#ff1e42]/75 hover:bg-[#ff1e42]/22 hover:text-white"
                >
                  <span>{t.beyondCode.instagram.cta}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="font-mono text-[11px] text-zinc-500">
                  instagram.com/umutayhan99
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0f19]/80 p-6 transition hover:border-[#00d294]/45">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#00d294]">
                    <SpotifyIcon className="h-4 w-4" />
                    {t.beyondCode.spotify.label}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    audio // stream
                  </span>
                </div>

                {spotifyEmbedUrl ? (
                  <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#05070d]">
                    <iframe
                      title="Spotify Playlist"
                      src={spotifyEmbedUrl}
                      width="100%"
                      height="152"
                      sandbox="allow-scripts allow-same-origin allow-popups"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="block border-0"
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                      {t.beyondCode.spotify.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                      {t.beyondCode.spotify.description}
                    </p>
                  </>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <a
                  href={SITE.links.spotifyProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#00d294]/35 bg-[#00d294]/10 px-4 py-2 text-sm font-medium text-[#7cf2cc] transition hover:border-[#00d294]/70 hover:bg-[#00d294]/20 hover:text-white"
                >
                  <span>{t.beyondCode.spotify.cta}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="font-mono text-[11px] text-zinc-500">
                  open.spotify.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="iletisim" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="hud-corners overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f19]/90 p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
                {t.contactCta.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t.contactCta.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {t.contactCta.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#ff1e42] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff3858] hover:shadow-[0_0_24px_rgba(255,30,66,0.35)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contactCta.primaryCta}</span>
                </a>
                <Link
                  href={routes.contact}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-[#ff1e42]/50 hover:text-white"
                >
                  <span>{t.contactCta.moreContact}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#05070d]/80">
              {[
                {
                  label: "GitHub",
                  value: SITE.handles.github,
                  href: SITE.links.github,
                  icon: <GitHubIcon className="h-4 w-4 text-zinc-400" />,
                },
                {
                  label: "LinkedIn",
                  value: SITE.handles.linkedin,
                  href: SITE.links.linkedin,
                  icon: <LinkedInIcon className="h-4 w-4 text-zinc-400" />,
                },
                {
                  label: "Upwork",
                  value: "Umut Ayhan",
                  href: SITE.links.upwork,
                  icon: <UpworkIcon className="h-4 w-4 text-zinc-400" />,
                },
                {
                  label: t.contactCta.emailLabel,
                  value: SITE.email,
                  href: `mailto:${SITE.email}`,
                  icon: <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center justify-between px-4 py-3.5 transition hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <div>
                      <p className="text-xs text-zinc-500">{item.label}</p>
                      <p className="font-mono text-xs text-zinc-200 group-hover:text-[#ff4d6d]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-500 transition group-hover:text-[#ff4d6d]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
