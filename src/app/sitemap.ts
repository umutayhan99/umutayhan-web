import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.baseUrl;

  const staticPairs = [
    { tr: `${base}`, en: `${base}/en`, priorityTr: 1, priorityEn: 0.95, freq: "monthly" as const },
    { tr: `${base}/hakkimda`, en: `${base}/en/about`, priorityTr: 0.85, priorityEn: 0.8, freq: "monthly" as const },
    { tr: `${base}/projeler`, en: `${base}/en/projects`, priorityTr: 0.9, priorityEn: 0.85, freq: "weekly" as const },
    { tr: `${base}/iletisim`, en: `${base}/en/contact`, priorityTr: 0.7, priorityEn: 0.65, freq: "yearly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPairs.flatMap((pair) => [
    {
      url: pair.tr,
      lastModified: now,
      changeFrequency: pair.freq,
      priority: pair.priorityTr,
      alternates: { languages: { tr: pair.tr, en: pair.en } },
    },
    {
      url: pair.en,
      lastModified: now,
      changeFrequency: pair.freq,
      priority: pair.priorityEn,
      alternates: { languages: { tr: pair.tr, en: pair.en } },
    },
  ]);

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.flatMap((project) => {
    const trUrl = `${base}/projeler/${project.slug}`;
    const enUrl = `${base}/en/projects/${project.slug}`;
    return [
      {
        url: trUrl,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: project.featured ? 0.85 : 0.75,
        alternates: { languages: { tr: trUrl, en: enUrl } },
      },
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: project.featured ? 0.8 : 0.7,
        alternates: { languages: { tr: trUrl, en: enUrl } },
      },
    ];
  });

  return [...staticEntries, ...projectEntries];
}
