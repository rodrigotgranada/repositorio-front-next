import type { Metadata } from "next";
import { LoginPageView } from "@/features/auth";
import { fetchPublicSiteConfig } from "@/shared/services/public-api";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Autenticacao",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AutenticacaoPage() {
  const siteConfig = await fetchPublicSiteConfig();
  return <LoginPageView siteConfig={siteConfig} />;
}
