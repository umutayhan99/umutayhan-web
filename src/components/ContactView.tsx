import { ArrowUpRight, Check, Clock, Mail, MapPin } from "lucide-react";
import { getRoutes, SITE, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";
import { SiteShell } from "./SiteShell";
import { CopyButton } from "./CopyButton";
import { ContactForm } from "./ContactForm";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  SpotifyIcon,
  UpworkIcon,
} from "./BrandIcons";

export function ContactView({ locale }: { locale: Locale }) {
  const t = PROFILE[locale];
  const c = t.contactPage;
  const routes = getRoutes(locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "tr" ? "Ana Sayfa" : "Home", path: routes.home },
    { name: t.nav.contact, path: routes.contact },
  ]);

  const socials = [
    {
      label: "GitHub",
      handle: SITE.handles.github,
      href: SITE.links.github,
      icon: <GitHubIcon className="h-4 w-4" />,
    },
    {
      label: "LinkedIn",
      handle: SITE.handles.linkedin,
      href: SITE.links.linkedin,
      icon: <LinkedInIcon className="h-4 w-4" />,
    },
    {
      label: "Upwork",
      handle: "Umut Ayhan",
      href: SITE.links.upwork,
      icon: <UpworkIcon className="h-4 w-4" />,
    },
    {
      label: "Instagram",
      handle: SITE.handles.instagram,
      href: SITE.links.instagram,
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    {
      label: "Spotify",
      handle: "Profile",
      href: SITE.links.spotifyProfile,
      icon: <SpotifyIcon className="h-4 w-4" />,
    },
  ];

  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
            {c.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {c.lead}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="hud-corners rounded-2xl border border-white/10 bg-[#0b0f19]/85 p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {c.directTitle}
            </h2>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#05070d] p-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#ff4d6d]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-zinc-500">{c.emailLabel}</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-mono text-sm text-white hover:text-[#ff4d6d]"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
              <CopyButton
                value={SITE.email}
                label={t.projectsSection.copy}
                copiedLabel={t.projectsSection.copied}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-white/10 bg-[#05070d]/70 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <Clock className="h-3.5 w-3.5 text-[#00d294]" aria-hidden="true" />
                  {c.responseLabel}
                </p>
                <p className="mt-1 font-mono text-xs font-medium text-white">
                  {c.responseValue}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#05070d]/70 p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-[#ff4d6d]" aria-hidden="true" />
                  {c.locationLabel}
                </p>
                <p className="mt-1 font-mono text-xs font-medium text-white">
                  {SITE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0f19]/85 p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
              {c.topicsTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              {c.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d6d]"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f19]/85">
            <div className="border-b border-white/10 px-6 py-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {c.socialsTitle}
              </h2>
            </div>
            <div className="divide-y divide-white/10">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-6 py-3.5 transition hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-3 text-zinc-300 group-hover:text-[#ff4d6d]">
                    {item.icon}
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.handle}
                    </span>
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

        <div className="rounded-2xl border border-white/10 bg-[#0b0f19]/85 p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {c.formTitle}
          </h2>
          <p className="mt-2 text-sm text-zinc-400">{c.formSubtitle}</p>

          <div className="mt-6">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
