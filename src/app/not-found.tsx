import { NotFoundPageView } from "@/features/portfolio";
import { fetchPublicSiteConfig } from "@/shared/services/public-api";

export default async function NotFoundPage() {
  const siteConfig = await fetchPublicSiteConfig();
  return <NotFoundPageView siteConfig={siteConfig} />;
}
