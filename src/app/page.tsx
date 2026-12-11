import { PortfolioHomePage } from "@/features/portfolio";
import {
  fetchPublicExperiences,
  fetchPublicProfile,
  fetchPublicProjects,
  fetchPublicSiteConfig,
} from "@/shared/services/public-api";
import { JsonLdScript } from "@/shared/ui/atoms";
import { buildPersonJsonLd } from "@/shared/utils/seo";

export const revalidate = 300;

export default async function HomePage() {
  const siteConfig = await fetchPublicSiteConfig();
  const [profile, projects, experiences] = await Promise.all([
    fetchPublicProfile(),
    siteConfig.projectsEnabled ? fetchPublicProjects() : Promise.resolve([]),
    siteConfig.experiencesEnabled ? fetchPublicExperiences() : Promise.resolve([]),
  ]);

  return (
    <>
      <JsonLdScript data={buildPersonJsonLd(profile)} />
      <PortfolioHomePage
        profile={profile}
        projects={projects}
        experiences={experiences}
        siteConfig={siteConfig}
      />
    </>
  );
}
