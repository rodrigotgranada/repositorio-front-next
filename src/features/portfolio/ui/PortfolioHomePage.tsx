import React from "react";
import type { ProjectSummary, PublicExperience, PublicProfile, PublicSiteConfig } from "@/shared/types";
import { LayoutContainer, NavLink } from "@/shared/ui/atoms";
import { SectionHeader } from "@/shared/ui/molecules";
import { ExperienceTimeline, PublicPageShell, TechStackSection } from "@/shared/ui/organisms";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";
import { FeaturedProjectsSection } from "./FeaturedProjectsSection";
import { HeroSection } from "./HeroSection";

export interface PortfolioHomePageProps {
  profile: PublicProfile | null;
  projects: ProjectSummary[];
  experiences: PublicExperience[];
  siteConfig: PublicSiteConfig;
}

function HomeContactBanner() {
  return (
    <LayoutContainer as="section" layout="card" padding="lg" gap="md" ariaLabel={PORTFOLIO_CONSTANTS.contactCtaTitle}>
      <SectionHeader
        eyebrow={PORTFOLIO_CONSTANTS.contactCtaEyebrow}
        title={PORTFOLIO_CONSTANTS.contactCtaTitle}
        subtitle={PORTFOLIO_CONSTANTS.contactCtaSubtitle}
        action={
          <NavLink href="/contato" variant="button-secondary">
            {PORTFOLIO_CONSTANTS.ctaContact}
          </NavLink>
        }
      />
    </LayoutContainer>
  );
}

export function PortfolioHomePage({
  profile,
  projects,
  experiences,
  siteConfig,
}: PortfolioHomePageProps) {
  return (
    <PublicPageShell currentPath="/" siteConfig={siteConfig} profile={profile}>
      <HeroSection profile={profile} siteConfig={siteConfig} />
      <TechStackSection stacks={profile?.stacks ?? []} />
      {siteConfig.projectsEnabled ? <FeaturedProjectsSection projects={projects} /> : null}
      {siteConfig.experiencesEnabled ? <ExperienceTimeline experiences={experiences} /> : null}
      {siteConfig.contactEnabled ? <HomeContactBanner /> : null}
    </PublicPageShell>
  );
}
