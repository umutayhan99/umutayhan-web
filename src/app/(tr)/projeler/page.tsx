import type { Metadata } from "next";
import { ProjectsView } from "@/components/ProjectsView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.tr.meta.projectsTitle,
  description: PROFILE.tr.meta.projectsDesc,
  locale: "tr",
  canonicalPath: "/projeler",
  trPath: "/projeler",
  enPath: "/en/projects",
});

export default function ProjectsPage() {
  return <ProjectsView locale="tr" />;
}
