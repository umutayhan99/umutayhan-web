import type { Metadata } from "next";
import { ProjectsView } from "@/components/ProjectsView";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: PROFILE.en.meta.projectsTitle,
  description: PROFILE.en.meta.projectsDesc,
  locale: "en",
  canonicalPath: "/en/projects",
  trPath: "/projeler",
  enPath: "/en/projects",
});

export default function EnglishProjectsPage() {
  return <ProjectsView locale="en" />;
}
