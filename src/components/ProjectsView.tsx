import { getRoutes, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";
import { SiteShell } from "./SiteShell";
import { ProjectFilterGrid } from "./ProjectFilterGrid";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";

export function ProjectsView({ locale }: { locale: Locale }) {
  const full = PROFILE[locale];
  const t = full.projectsSection;
  const routes = getRoutes(locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "tr" ? "Ana Sayfa" : "Home", path: routes.home },
    { name: full.nav.projects, path: routes.projects },
  ]);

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
            {t.pageEyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {t.pageTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ProjectFilterGrid locale={locale} />
      </section>
    </SiteShell>
  );
}
