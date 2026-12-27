import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.en.meta.contactTitle,
  description: PROFILE.en.meta.contactDesc,
  locale: "en",
  canonicalPath: "/en/contact",
  trPath: "/iletisim",
  enPath: "/en/contact",
});

export default function EnglishContactPage() {
  return <ContactView locale="en" />;
}
