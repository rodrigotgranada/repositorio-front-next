import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailPage } from "@/features/projects";
import {
  fetchPublicProfile,
  fetchPublicProjectBySlug,
  fetchPublicProjects,
  fetchPublicSiteConfig,
} from "@/shared/services/public-api";
import { JsonLdScript } from "@/shared/ui/atoms";
import { isValidSafeUrl } from "@/shared/utils/sanitize";
import { buildProjectJsonLd } from "@/shared/utils/seo";

export const revalidate = 300;

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.projectsEnabled) {
    return [];
  }
  const projects = await fetchPublicProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.projectsEnabled) {
    return { title: "Estudo de caso indisponivel" };
  }
  const project = await fetchPublicProjectBySlug(slug);
  if (!project) {
    return { title: "Projeto nao encontrado" };
  }

  const images = isValidSafeUrl(project.coverImageUrl) ? [{ url: project.coverImageUrl! }] : undefined;
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images,
    },
  };
}

export default async function ProjetoDetalhePage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.projectsEnabled) {
    notFound();
  }

  const [project, profile] = await Promise.all([
    fetchPublicProjectBySlug(slug),
    fetchPublicProfile(),
  ]);
  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLdScript data={buildProjectJsonLd(project)} />
      <CaseStudyDetailPage project={project} siteConfig={siteConfig} profile={profile} />
    </>
  );
}
