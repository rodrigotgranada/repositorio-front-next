import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsCatalogPage } from "@/features/projects";
import {
  fetchPublicProfile,
  fetchPublicProjects,
  fetchPublicSiteConfig,
} from "@/shared/services/public-api";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.projectsEnabled) {
    return { title: "Modulo indisponivel" };
  }
  return {
    title: "Projetos & Estudos de Caso",
    description:
      "Catalogo de projetos e estudos de caso arquiteturais em Java 21, Quarkus 3 e Next.js.",
  };
}

export default async function ProjetosPage() {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.projectsEnabled) {
    notFound();
  }
  const [projects, profile] = await Promise.all([
    fetchPublicProjects(),
    fetchPublicProfile(),
  ]);

  return <ProjectsCatalogPage projects={projects} siteConfig={siteConfig} profile={profile} />;
}
