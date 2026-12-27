import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Terminal,
} from "lucide-react";
import {
  getRelatedProjects,
  type ProjectItem,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { getRoutes, type Locale } from "@/data/site";
import { SiteShell } from "./SiteShell";
import { CopyButton } from "./CopyButton";
import { GitHubIcon } from "./BrandIcons";
import {
  buildBreadcrumbJsonLd,
  buildSoftwareSourceCodeJsonLd,
  safeJsonLd,
} from "@/lib/seo";

export function ProjectDetailView({
  locale,
  project,
}: {
  locale: Locale;
  project: ProjectItem;
}) {
  const t = PROFILE[locale].projectsSection;
  const routes = getRoutes(locale);
  const data = project.locales[locale];
  const related = getRelatedProjects(project.slug, 3);
  const setupText = project.setupCommands.join("\n");
  const detailPath = routes.projectDetail(project.slug);
  const codeJsonLd = buildSoftwareSourceCodeJsonLd(project, locale, detailPath);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: locale === "tr" ? "Ana Sayfa" : "Home", path: routes.home },
    { name: PROFILE[locale].nav.projects, path: routes.projects },
    { name: data.title, path: detailPath },
  ]);

  return (
    <SiteShell locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(codeJsonLd) }}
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
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <Link
            href={routes.projects}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-[#ff4d6d]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.backToAll}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
              {data.shortTag}
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#00d294]/30 bg-[#00d294]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#00d294]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d294]" />
                {t.liveBadge}
              </span>
            )}
            <span className="font-mono text-xs text-zinc-500">
              {project.year}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {data.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {data.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#ff1e42] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff3858] hover:shadow-[0_0_24px_rgba(255,30,66,0.35)]"
              >
                <span>{t.openLive}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-[#ff1e42]/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t.viewSource}</span>
            </a>
          </div>

          <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {data.metrics.map((metric) => (
              <div key={metric.label} className="bg-[#0b0f19] p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-base font-semibold text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0b0f19]/75 p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ff4d6d]">
              {t.problemLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {data.problem}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b0f19]/75 p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ff4d6d]">
              {t.solutionLabel}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {data.solution}
            </p>
          </div>
        </div>

        <section className="mt-10 rounded-xl border border-white/10 bg-[#0b0f19]/75 p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#ff4d6d]">
            {t.architectureLabel}
          </h2>
          <ul className="mt-4 space-y-3">
            {data.architectureHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00d294]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
            {t.stackLabel}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f19]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-[#ff4d6d]" aria-hidden="true" />
                {project.entryFile}
              </span>
              <span className="font-mono text-[10px] uppercase text-zinc-500">
                {project.previewLanguage}
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{project.previewSnippet}</code>
            </pre>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f19]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
              <span className="font-mono text-xs text-zinc-400">
                {t.setupLabel}
              </span>
              <CopyButton
                value={setupText}
                label={t.copy}
                copiedLabel={t.copied}
              />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#7cf2cc]">
              <code>{setupText}</code>
            </pre>
          </div>
        </div>
      </article>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-xl font-bold tracking-tight text-white">
            {t.relatedTitle}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((item) => {
              const itemData = item.locales[locale];
              return (
                <Link
                  key={item.slug}
                  href={routes.projectDetail(item.slug)}
                  className="group rounded-xl border border-white/10 bg-[#0b0f19]/75 p-4 transition hover:border-[#ff1e42]/50"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#ff4d6d]">
                    {itemData.shortTag}
                  </p>
                  <h3 className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold text-white group-hover:text-[#ff4d6d]">
                    <span>{itemData.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-zinc-400">
                    {itemData.tagline}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
