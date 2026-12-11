import {
  DEFAULT_SITE_CONFIG,
  type ProjectDetail,
  type ProjectSummary,
  type PublicExperience,
  type PublicProfile,
  type PublicSiteConfig,
} from "@/shared/types";

export const PUBLIC_REVALIDATE_SECONDS = 300;

export const PUBLIC_CACHE_TAGS = {
  siteConfig: "site-config",
  profile: "profile",
  experiences: "experiences",
  projects: "projects",
  projectDetail: (slug: string) => `project-${slug}`,
} as const;

function resolveApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  return configured.replace(/\/+$/, "");
}

async function fetchPublicJson<T>(path: string, tags: string[], fallback: T): Promise<T> {
  try {
    const response = await fetch(`${resolveApiBaseUrl()}${path}`, {
      next: { revalidate: PUBLIC_REVALIDATE_SECONDS, tags },
    });
    if (!response.ok) {
      return fallback;
    }
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function fetchPublicSiteConfig(): Promise<PublicSiteConfig> {
  return fetchPublicJson<PublicSiteConfig>(
    "/public/site-config",
    [PUBLIC_CACHE_TAGS.siteConfig],
    DEFAULT_SITE_CONFIG
  );
}

export function fetchPublicProfile(): Promise<PublicProfile | null> {
  return fetchPublicJson<PublicProfile | null>(
    "/public/profile",
    [PUBLIC_CACHE_TAGS.profile],
    null
  );
}

export function fetchPublicExperiences(): Promise<PublicExperience[]> {
  return fetchPublicJson<PublicExperience[]>(
    "/public/experiences",
    [PUBLIC_CACHE_TAGS.experiences],
    []
  );
}

export function fetchPublicProjects(tag?: string): Promise<ProjectSummary[]> {
  const cleanTag = tag?.trim();
  const query = cleanTag ? `?tag=${encodeURIComponent(cleanTag)}` : "";
  return fetchPublicJson<ProjectSummary[]>(
    `/public/projects${query}`,
    [PUBLIC_CACHE_TAGS.projects],
    []
  );
}

export function fetchPublicProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  const safeSlug = encodeURIComponent(slug.trim());
  return fetchPublicJson<ProjectDetail | null>(
    `/public/projects/${safeSlug}`,
    [PUBLIC_CACHE_TAGS.projects, PUBLIC_CACHE_TAGS.projectDetail(slug)],
    null
  );
}
