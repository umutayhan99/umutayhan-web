import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/RootDocument";
import { buildBaseMetadata } from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#05070d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = buildBaseMetadata("tr");

export default function TurkishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootDocument locale="tr">{children}</RootDocument>;
}
