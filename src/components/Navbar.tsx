"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { getRoutes, SITE, switchLocalePath, type Locale } from "@/data/site";
import { PROFILE } from "@/data/profile";

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const routes = getRoutes(locale);
  const copy = PROFILE[locale].nav;

  const trHref = switchLocalePath(pathname, "tr");
  const enHref = switchLocalePath(pathname, "en");

  const navItems = [
    { href: routes.about, label: copy.about, active: pathname === routes.about },
    { href: routes.expertise, label: copy.expertise, active: false },
    {
      href: routes.projects,
      label: copy.projects,
      active: pathname.startsWith(routes.projects),
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={routes.home}
          className="group flex items-center gap-1.5 text-lg tracking-tight sm:text-xl"
          onClick={() => setOpen(false)}
        >
          <span className="font-mono text-sm font-semibold text-[#ff4d6d] transition group-hover:drop-shadow-[0_0_8px_rgba(255,30,66,0.75)]">
            {"//"}
          </span>
          <span className="font-bold text-white">{SITE.firstName}</span>
          <span className="font-light text-zinc-400">{SITE.lastName}</span>
        </Link>

        <nav
          aria-label={locale === "tr" ? "Ana gezinme" : "Primary navigation"}
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition ${
                item.active
                  ? "text-[#ff4d6d]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href={routes.contact}
            className="rounded-full bg-[#ff1e42] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-[#ff3858] hover:shadow-[0_0_18px_rgba(255,30,66,0.4)]"
          >
            {copy.contact}
          </Link>

          <div
            className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[11px]"
            role="group"
            aria-label={locale === "tr" ? "Dil seçimi" : "Language switcher"}
          >
            <Link
              href={trHref}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "tr"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
              aria-current={locale === "tr" ? "page" : undefined}
            >
              TR
            </Link>
            <Link
              href={enHref}
              className={`rounded-full px-2.5 py-1 transition ${
                locale === "en"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <div
            className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 font-mono text-[11px]"
            role="group"
            aria-label={locale === "tr" ? "Dil seçimi" : "Language switcher"}
          >
            <Link
              href={trHref}
              onClick={() => setOpen(false)}
              className={`rounded-full px-2 py-1 transition ${
                locale === "tr"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-zinc-400"
              }`}
            >
              TR
            </Link>
            <Link
              href={enHref}
              onClick={() => setOpen(false)}
              className={`rounded-full px-2 py-1 transition ${
                locale === "en"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-zinc-400"
              }`}
            >
              EN
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={
              open
                ? locale === "tr"
                  ? "Menüyü kapat"
                  : "Close menu"
                : locale === "tr"
                  ? "Menüyü aç"
                  : "Open menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 transition hover:border-[#ff1e42]/50 hover:text-white"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-white/10 bg-[#05070d] px-4 pb-4 pt-2 md:hidden">
          <nav
            aria-label={locale === "tr" ? "Mobil menü" : "Mobile navigation"}
            className="flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm transition ${
                  item.active
                    ? "bg-[#ff1e42]/15 text-[#ff4d6d]"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={routes.contact}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-[#ff1e42] px-3 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#ff3858]"
            >
              {copy.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
