import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactPageView } from "@/features/contact";
import { fetchPublicProfile, fetchPublicSiteConfig } from "@/shared/services/public-api";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.contactEnabled) {
    return { title: "Contato indisponivel" };
  }
  return {
    title: "Contato",
    description: "Envie uma mensagem para consultoria, projetos ou oportunidades em engenharia.",
  };
}

export default async function ContatoPage() {
  const siteConfig = await fetchPublicSiteConfig();
  if (!siteConfig.contactEnabled) {
    notFound();
  }

  const profile = await fetchPublicProfile();
  return <ContactPageView profile={profile} siteConfig={siteConfig} />;
}
