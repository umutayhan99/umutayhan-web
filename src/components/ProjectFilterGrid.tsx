"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ExternalLink, Terminal } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { getRoutes, type Locale } from "@/data/site";

type FilterValue = "all" | ProjectCategory;

export function ProjectFilterGrid({
  locale,
  maxItems,
}: {
  locale: Locale;
  maxItems?: number;
}) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const t = PROFILE[locale].projectsSection;
  const routes = getRoutes(locale);

  const filtered = PROJECTS.filter((project) =>
    filter === "all" ? true : project.categories.includes(filter),
  );
  const visible = maxItems ? filtered.slice(0, maxItems) : filtered;

  const filterButtons: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: t.filters.all, count: PROJECTS.length },
    {
      value: "backend",
      label: t.filters.backend,
      count: PROJECTS.filter((p) => p.categories.includes("backend")).length,
    },
    {
      value: "data",
      label: t.filters.data,
      count: PROJECTS.filter((p) => p.categories.includes("data")).length,
    },
  ];

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label={locale === "tr" ? "Proje kategorileri" : "Project categories"}
      >
        {filterButtons.map((btn) => {
          const isActive = filter === btn.value;
          return (
            <button
              key={btn.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(btn.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                isActive
                  ? "border-[#ff1e42]/65 bg-[#ff1e42]/15 text-[#ff4d6d] shadow-[0_0_16px_rgba(255,30,66,0.16)]"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
              }`}
            >
              <span>{btn.label}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-[#ff1e42]/25 text-[#ff8fa3]"
                    : "bg-white/5 text-zinc-500"
                }`}
              >
                {btn.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => {
          const data = project.locales[locale];
          const isKithue = project.slug === "kithue";

          return (
            <article
              key={project.slug}
              className={`group flex h-full flex-col rounded-xl border bg-[#0b0f19]/80 p-5 transition duration-200 hover:-translate-y-0.5 hover:bg-[#11131d] ${
                isKithue
                  ? "hud-corners border-[#ff1e42]/45 shadow-[0_0_32px_rgba(255,30,66,0.09)] hover:border-[#ff1e42]/75"
                  : "border-white/10 hover:border-[#ff1e42]/45"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#ff4d6d]">
                  {data.shortTag}
                </span>

                <div className="flex items-center gap-1.5">
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#00d294]/30 bg-[#00d294]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#00d294]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00d294]" />
                      {t.liveBadge}
                    </span>
                  )}
                  {isKithue && (
                    <span className="rounded-full border border-[#ff1e42]/40 bg-[#ff1e42]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#ff8fa3]">
                      {t.featuredBadge}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-tight text-white transition group-hover:text-[#ff4d6d]">
                <Link
                  href={routes.projectDetail(project.slug)}
                  className="focus:outline-none"
                >
                  {data.title}
                </Link>
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                {data.tagline}
              </p>

              <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <Terminal className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                <span>{project.entryFile}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <Link
                  href={routes.projectDetail(project.slug)}
                  className="inline-flex items-center gap-1 text-sm font-medium text-zinc-200 transition hover:text-[#ff4d6d]"
                >
                  <span>{t.viewDetails}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition hover:text-[#00d294]"
                  >
                    <span>demo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
