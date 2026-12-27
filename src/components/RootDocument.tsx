import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import type { Locale } from "@/data/site";
import { buildRootEntityGraphJsonLd, safeJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const rootGraph = buildRootEntityGraphJsonLd();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05070d] font-sans text-zinc-200 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(rootGraph) }}
        />
        {children}
      </body>
    </html>
  );
}
