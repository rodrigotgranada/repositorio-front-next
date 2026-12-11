import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPageView } from "@/features/about";
import {
  fetchPublicExperiences,
  fetchPublicProfile,
  fetchPublicSiteConfig,
} from "@/shared/services/public-api";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.aboutEnabled) {
    return { title: "Pagina indisponivel" };
  }
  return {
    title: "Sobre & Trajetoria",
    description:
      "Experiencia profissional, formacao academica, stack tecnica e curriculo de Rodrigo Granada.",
  };
}

export default async function SobrePage() {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.aboutEnabled) {
    notFound();
  }

  const [profile, experiences] = await Promise.all([
    fetchPublicProfile(),
    siteConfig.experiencesEnabled ? fetchPublicExperiences() : Promise.resolve([]),
  ]);

  return <AboutPageView profile={profile} experiences={experiences} siteConfig={siteConfig} />;
}
