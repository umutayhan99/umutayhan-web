import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.en.meta.aboutTitle,
  description: PROFILE.en.meta.aboutDesc,
  locale: "en",
  canonicalPath: "/en/about",
  trPath: "/hakkimda",
  enPath: "/en/about",
});

export default function EnglishAboutPage() {
  return <AboutView locale="en" />;
}
