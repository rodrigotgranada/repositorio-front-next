import { NotFoundPageView } from "@/features/portfolio";
import { fetchPublicProfile, fetchPublicSiteConfig } from "@/shared/services/public-api";

export default async function NotFoundPage() {
  const [siteConfig, profile] = await Promise.all([
    fetchPublicSiteConfig(),
    fetchPublicProfile(),
  ]);
  return <NotFoundPageView siteConfig={siteConfig} profile={profile} />;
}
