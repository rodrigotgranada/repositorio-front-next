import type { Metadata } from "next";
import { LoginPageView } from "@/features/auth";
import { fetchPublicProfile, fetchPublicSiteConfig } from "@/shared/services/public-api";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Autenticacao",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AutenticacaoPage() {
  const [siteConfig, profile] = await Promise.all([
    fetchPublicSiteConfig(),
    fetchPublicProfile(),
  ]);
  return <LoginPageView siteConfig={siteConfig} profile={profile} />;
}
