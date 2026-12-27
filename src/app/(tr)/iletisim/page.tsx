import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.tr.meta.contactTitle,
  description: PROFILE.tr.meta.contactDesc,
  locale: "tr",
  canonicalPath: "/iletisim",
  trPath: "/iletisim",
  enPath: "/en/contact",
});

export default function ContactPage() {
  return <ContactView locale="tr" />;
}
