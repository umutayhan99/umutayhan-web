import type { Metadata } from "next";
import { AboutView } from "@/components/AboutView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.tr.meta.aboutTitle,
  description: PROFILE.tr.meta.aboutDesc,
  locale: "tr",
  canonicalPath: "/hakkimda",
  trPath: "/hakkimda",
  enPath: "/en/about",
});

export default function AboutPage() {
  return <AboutView locale="tr" />;
}
