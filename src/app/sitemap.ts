import type { MetadataRoute } from "next";
import { fetchPublicProjects, fetchPublicSiteConfig } from "@/shared/services/public-api";
import { resolveSiteUrl } from "@/shared/utils/seo";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = resolveSiteUrl();
  const siteConfig = await fetchPublicSiteConfig();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];

  if (siteConfig.aboutEnabled) {
    entries.push({ url: `${baseUrl}/sobre`, lastModified: now, changeFrequency: "monthly", priority: 0.8 });
  }
  if (siteConfig.contactEnabled) {
    entries.push({ url: `${baseUrl}/contato`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  if (siteConfig.projectsEnabled) {
    entries.push({ url: `${baseUrl}/projetos`, lastModified: now, changeFrequency: "weekly", priority: 0.9 });
    const projects = await fetchPublicProjects();
    for (const project of projects) {
      entries.push({
        url: `${baseUrl}/projetos/${project.slug}`,
        lastModified: new Date(project.updatedAt),
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }
  }

  return entries;
}
