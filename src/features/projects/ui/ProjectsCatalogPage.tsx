"use client";

import React from "react";
import type { ProjectSummary, PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Button, Input, LayoutContainer } from "@/shared/ui/atoms";
import { EmptyState, SectionHeader } from "@/shared/ui/molecules";
import { ProjectCard, PublicPageShell } from "@/shared/ui/organisms";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { useProjectsFilter } from "../hooks/useProjectsFilter";

export interface ProjectsCatalogPageProps {
  projects: ProjectSummary[];
  siteConfig: PublicSiteConfig;
  profile?: PublicProfile | null;
}

export function ProjectsCatalogPage({ projects, siteConfig, profile }: ProjectsCatalogPageProps) {
  const filter = useProjectsFilter(projects);

  return (
    <PublicPageShell currentPath="/projetos" siteConfig={siteConfig} profile={profile}>
      <SectionHeader
        eyebrow={PROJECTS_FEATURE_CONSTANTS.catalogEyebrow}
        title={PROJECTS_FEATURE_CONSTANTS.catalogTitle}
        subtitle={PROJECTS_FEATURE_CONSTANTS.catalogSubtitle}
      />

      <LayoutContainer layout="card" padding="md" gap="sm">
        <Input
          value={filter.searchTerm}
          onChange={(event) => filter.setSearchTerm(event.target.value)}
          placeholder={PROJECTS_FEATURE_CONSTANTS.searchPlaceholder}
          aria-label={PROJECTS_FEATURE_CONSTANTS.searchAriaLabel}
        />

        <LayoutContainer layout="row-wrap" align="center" gap="xs">
          <Button
            size="sm"
            variant={filter.selectedTag === null ? "primary" : "secondary"}
            onClick={() => filter.selectTag(null)}
          >
            {PROJECTS_FEATURE_CONSTANTS.allTagsLabel}
          </Button>
          {filter.availableTags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              variant={filter.selectedTag === tag ? "primary" : "secondary"}
              onClick={() => filter.selectTag(tag)}
            >
              {tag}
            </Button>
          ))}
        </LayoutContainer>
      </LayoutContainer>

      {filter.filteredProjects.length === 0 ? (
        <EmptyState
          title={PROJECTS_FEATURE_CONSTANTS.emptyCatalogTitle}
          description={PROJECTS_FEATURE_CONSTANTS.emptyCatalogDescription}
          action={
            filter.hasActiveFilter ? (
              <Button size="sm" variant="secondary" onClick={filter.clearFilters}>
                {PROJECTS_FEATURE_CONSTANTS.clearFiltersLabel}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <LayoutContainer layout="grid-3" gap="md">
          {filter.filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </LayoutContainer>
      )}
    </PublicPageShell>
  );
}
