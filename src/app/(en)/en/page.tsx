import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: PROFILE.en.meta.homeTitle,
  description: PROFILE.en.meta.homeDesc,
  locale: "en",
  canonicalPath: "/en",
  trPath: "/",
  enPath: "/en",
  includeXDefault: true,
});

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
