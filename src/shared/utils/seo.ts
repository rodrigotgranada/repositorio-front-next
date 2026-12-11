import type { ProjectDetail, PublicProfile } from "@/shared/types";
import { isValidSafeUrl } from "./sanitize";

export function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return configured.replace(/\/+$/, "");
}

export function buildPersonJsonLd(profile: PublicProfile | null): Record<string, unknown> {
  const siteUrl = resolveSiteUrl();
  const sameAs = [profile?.githubUrl, profile?.linkedinUrl].filter((url): url is string =>
    isValidSafeUrl(url)
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile?.fullName || "Rodrigo Granada",
    jobTitle: profile?.headline || "Engenheiro de Software Java & Next.js",
    description:
      profile?.pitch ||
      "Portfolio profissional e hub de estudos de caso em Java 21, Quarkus 3 e Next.js.",
    url: siteUrl,
    sameAs,
  };
}

export function buildProjectJsonLd(
  project: ProjectDetail,
  authorName = "Rodrigo Granada"
): Record<string, unknown> {
  const siteUrl = resolveSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/projetos/${project.slug}`,
    author: {
      "@type": "Person",
      name: authorName,
    },
    keywords: project.tags.join(", "),
    dateModified: project.updatedAt,
  };
}
