import Link from "next/link";
import { ArrowLeft, Code2, Terminal } from "lucide-react";
import { getRoutes, type Locale } from "@/data/site";
import { SiteShell } from "./SiteShell";

export function NotFoundView({ locale }: { locale: Locale }) {
  const routes = getRoutes(locale);
  const isEn = locale === "en";

  return (
    <SiteShell locale={locale}>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="cyber-grid-bg pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff1e42]/45 bg-[#ff1e42]/12 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#ff4d6d]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ERROR 404 // ROUTE_NOT_FOUND</span>
          </div>

          <p className="mt-6 font-mono text-7xl font-bold tracking-tighter text-white sm:text-9xl">
            4<span className="text-[#ff4d6d]">0</span>4
          </p>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {isEn
              ? "This node could not be found."
              : "Bu düğüm ağda bulunamadı."}
          </h1>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            {isEn
              ? "The page you requested may have moved, been removed, or never existed."
              : "Aradığın sayfa taşınmış, silinmiş veya hiç var olmamış olabilir."}
          </p>

          <div className="mx-auto mt-8 max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#0b0f19] text-left">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff1e42]/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00d294]/70" />
              <span className="ml-2 font-mono text-[10px] text-zinc-500">
                umutayhan@netrunner:~
              </span>
            </div>
            <div className="space-y-1.5 p-4 font-mono text-xs">
              <p className="text-zinc-400">
                <span className="text-[#ff4d6d]">$</span> GET /requested-route
              </p>
              <p className="text-[#ff4d6d]">
                HTTP/1.1 404 Not Found — signal lost
              </p>
              <p className="text-zinc-300">
                <span className="text-[#ff4d6d]">$</span> reconnect --target=
                {routes.home}
                <span className="terminal-cursor ml-1 inline-block h-3.5 w-2 bg-[#ff1e42] align-middle" />
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={routes.home}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff1e42] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff3858]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? "Back Home" : "Ana Sayfaya Dön"}</span>
            </Link>
            <Link
              href={routes.projects}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-[#ff1e42]/50 hover:text-white"
            >
              <Code2 className="h-4 w-4 text-[#ff4d6d]" aria-hidden="true" />
              <span>{isEn ? "Browse Projects" : "Projelere Göz At"}</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
