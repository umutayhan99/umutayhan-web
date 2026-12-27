import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { LangSync } from "./LangSync";
import type { Locale } from "@/data/site";

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#05070d] text-zinc-200">
      <LangSync locale={locale} />
      <Navbar locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
