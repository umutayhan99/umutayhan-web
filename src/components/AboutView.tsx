import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
} from "lucide-react";
import { getRoutes, SITE, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";
import { SiteShell } from "./SiteShell";
import {
  buildBreadcrumbJsonLd,
  buildProfilePageJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import {
  GitHubIcon,
  LinkedInIcon,
  UpworkIcon,
} from "./BrandIcons";

export function AboutView({ locale }: { locale: Locale }) {
  const t = PROFILE[locale];
  const a = t.aboutPage;
  const routes = getRoutes(locale);
  const cvFiles = SITE.cvFiles[locale];
  const profileJsonLd = buildProfilePageJsonLd(locale, routes.about);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "tr" ? "Ana Sayfa" : "Home", path: routes.home },
    { name: t.nav.about, path: routes.about },
  ]);

  const quickLinks = [
    {
      label: "GitHub",
      href: SITE.links.github,
      external: true,
      icon: <GitHubIcon className="h-3.5 w-3.5" />,
    },
    {
      label: "LinkedIn",
      href: SITE.links.linkedin,
      external: true,
      icon: <LinkedInIcon className="h-3.5 w-3.5" />,
    },
    {
      label: "Upwork",
      href: SITE.links.upwork,
      external: true,
      icon: <UpworkIcon className="h-3.5 w-3.5" />,
    },
    {
      label: locale === "tr" ? "Kithue (Canlı)" : "Kithue (Live)",
      href: SITE.links.kithue,
      external: true,
      highlight: true,
      icon: <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      label: locale === "tr" ? "E-posta" : "Email",
      href: `mailto:${SITE.email}`,
      external: false,
      icon: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
    },
  ];

  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(profileJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-[#ff1e42]/[0.1] blur-[110px]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {a.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {a.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {a.lead}
            </p>

            <div className="mt-6">
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {a.quickLinksLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition ${
                      link.highlight
                        ? "border-[#00d294]/40 bg-[#00d294]/10 text-[#7cf2cc] hover:border-[#00d294]/70 hover:text-white"
                        : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-[#ff1e42]/55 hover:bg-[#ff1e42]/12 hover:text-white"
                    }`}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
              {a.stats.map((stat) => (
                <div key={stat.label} className="bg-[#0b0f19] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs lg:ml-auto lg:mr-0">
            <div className="hud-corners rounded-2xl border border-white/10 bg-[#0b0f19]/90 p-3">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#05070d]">
                <Image
                  src={SITE.portraitPath}
                  alt={SITE.name}
                  fill
                  priority
                  sizes="320px"
                  className="object-cover object-[50%_62%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070d]/70 via-[#05070d]/15 to-transparent"
                />
              </div>
              <p className="mt-3 text-center font-mono text-xs text-[#ff4d6d]">
                {t.hero.cardRole} · {SITE.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {a.storyTitle}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-zinc-400">
              {a.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {a.tracksEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {a.tracksTitle}
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {a.tracks.map((track) => (
                <div
                  key={track.code}
                  className="hud-corners flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0f19]/85 p-6 transition hover:border-[#ff1e42]/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#ff4d6d]">
                        {track.priority}
                      </span>
                      <span className="font-mono text-xs text-zinc-600">
                        {`//${track.code}`}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {track.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {track.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {a.experienceEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              {a.experienceTitle}
            </h2>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#0b0f19]/80 p-6">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ff1e42]/30 bg-[#ff1e42]/12 text-[#ff4d6d]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {a.experience.role}
                  </h3>
                  <p className="text-sm text-[#ff4d6d]">
                    {a.experience.organization}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {a.experience.period}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                {a.experience.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff1e42]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {a.educationEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              {a.educationTitle}
            </h2>

            <div className="mt-6 rounded-xl border border-white/10 bg-[#0b0f19]/80 p-6">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ff1e42]/30 bg-[#ff1e42]/12 text-[#ff4d6d]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {a.education.school}
                  </h3>
                  <p className="text-sm text-[#ff4d6d]">{a.education.degree}</p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {a.education.period}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-zinc-400">
                <div className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#05070d]/70 px-3.5 py-2.5">
                  <span className="text-zinc-400">{a.education.gpaLabel}</span>
                  <span className="font-mono font-semibold text-white">
                    {a.education.gpaValue}
                  </span>
                </div>
                <p className="leading-relaxed">
                  <span className="font-medium text-zinc-200">
                    {a.education.courseworkLabel}:{" "}
                  </span>
                  {a.education.coursework}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                  <Languages className="h-3.5 w-3.5 text-[#ff4d6d]" aria-hidden="true" />
                  <span>{a.languagesLabel}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {a.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
            {a.certsEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {a.certsTitle}
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.certificates.map((cert) => (
              <div
                key={`${cert.issuer}-${cert.title}`}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b0f19]/70 p-4 transition hover:border-[#ff1e42]/45"
              >
                <div className="flex items-start gap-2.5">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d6d]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-0.5 text-sm font-medium leading-snug text-white">
                      {cert.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 pl-6 font-mono text-[11px] text-zinc-500">
                  {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="hud-corners rounded-2xl border border-white/10 bg-[#0b0f19]/90 p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
                {a.cvEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {a.cvTitle}
              </h2>
            </div>
            <Link
              href={routes.contact}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#ff4d6d] hover:text-[#ff758f]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.contact}</span>
            </Link>
          </div>

          <p className="mt-2 max-w-2xl text-sm text-zinc-400">{a.cvNote}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {cvFiles.map((cv) => (
              <a
                key={cv.id}
                href={cv.href}
                download={cv.fileName}
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#05070d] p-4 transition hover:border-[#ff1e42]/55 hover:bg-[#11131d]"
              >
                <div>
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#ff4d6d]">
                    {cv.label}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {cv.subtitle}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#ff1e42]/45 bg-[#ff1e42]/12 px-3 py-1.5 font-mono text-xs text-[#ff8fa3] transition group-hover:bg-[#ff1e42] group-hover:text-white">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{a.downloadLabel}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
