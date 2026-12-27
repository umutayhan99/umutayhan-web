import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: PROFILE.tr.meta.homeTitle,
  description: PROFILE.tr.meta.homeDesc,
  locale: "tr",
  canonicalPath: "/",
  trPath: "/",
  enPath: "/en",
  includeXDefault: true,
});

export default function HomePage() {
  return <HomeView locale="tr" />;
}
