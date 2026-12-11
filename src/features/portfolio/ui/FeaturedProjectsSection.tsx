import React from "react";
import type { ProjectSummary } from "@/shared/types";
import { LayoutContainer, NavLink } from "@/shared/ui/atoms";
import { EmptyState, SectionHeader } from "@/shared/ui/molecules";
import { ProjectCard } from "@/shared/ui/organisms";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";

export interface FeaturedProjectsSectionProps {
  projects: ProjectSummary[];
}

function selectFeaturedProjects(projects: ProjectSummary[]): ProjectSummary[] {
  const featured = projects.filter((project) => project.featured);
  if (featured.length > 0) {
    return featured.slice(0, 3);
  }
  return projects.slice(0, 3);
}

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  const highlighted = selectFeaturedProjects(projects);

  return (
    <LayoutContainer as="section" layout="stack" gap="md" ariaLabel={PORTFOLIO_CONSTANTS.featuredTitle}>
      <SectionHeader
        eyebrow={PORTFOLIO_CONSTANTS.featuredEyebrow}
        title={PORTFOLIO_CONSTANTS.featuredTitle}
        subtitle={PORTFOLIO_CONSTANTS.featuredSubtitle}
        action={
          <NavLink href="/projetos" variant="button-secondary">
            {PORTFOLIO_CONSTANTS.viewAllProjects}
          </NavLink>
        }
      />

      {highlighted.length === 0 ? (
        <EmptyState
          title={PORTFOLIO_CONSTANTS.emptyProjectsTitle}
          description={PORTFOLIO_CONSTANTS.emptyProjectsDescription}
        />
      ) : (
        <LayoutContainer layout="grid-3" gap="md">
          {highlighted.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </LayoutContainer>
      )}
    </LayoutContainer>
  );
}
