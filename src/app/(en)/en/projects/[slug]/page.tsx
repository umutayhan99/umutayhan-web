import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const data = project.locales.en;
  return buildPageMetadata({
    title: data.title,
    description: data.tagline,
    locale: "en",
    canonicalPath: `/en/projects/${slug}`,
    trPath: `/projeler/${slug}`,
    enPath: `/en/projects/${slug}`,
  });
}

export default async function EnglishProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetailView locale="en" project={project} />;
}
