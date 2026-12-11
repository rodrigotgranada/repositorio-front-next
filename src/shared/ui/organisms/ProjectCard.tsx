import React from "react";
import { ArrowUpRight, Code2, Lock } from "lucide-react";
import type { ProjectSummary } from "@/shared/types";
import { Badge } from "@/shared/ui/atoms/Badge";
import { ExternalLink } from "@/shared/ui/atoms/ExternalLink";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { NavLink } from "@/shared/ui/atoms/NavLink";
import { Text } from "@/shared/ui/atoms/Text";
import { Title } from "@/shared/ui/atoms/Title";
import { SafeImage } from "@/shared/ui/molecules/SafeImage";
import { TagList } from "@/shared/ui/molecules/TagList";
import { PROJECT_CARD_CONSTANTS } from "./ProjectCard.constants";

export interface ProjectCardProps {
  project: ProjectSummary;
}

function RepositoryAction({ project }: { project: ProjectSummary }) {
  if (project.repositoryPrivate) {
    return (
      <LayoutContainer layout="stack" gap="xs">
        <LayoutContainer layout="row" align="center" gap="xs">
          <Lock size={14} aria-hidden="true" />
          <Badge tone="neutral">{PROJECT_CARD_CONSTANTS.privateRepoBadge}</Badge>
        </LayoutContainer>
        {project.repositoryNote ? (
          <Text size="xs" tone="secondary">
            {project.repositoryNote}
          </Text>
        ) : null}
      </LayoutContainer>
    );
  }

  return (
    <ExternalLink
      href={project.repositoryUrl}
      variant="ghost"
      size="sm"
      leftIcon={<Code2 size={14} />}
    >
      {PROJECT_CARD_CONSTANTS.repositoryAction}
    </ExternalLink>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusLabel = PROJECT_CARD_CONSTANTS.statusLabels[project.status];
  const statusTone = PROJECT_CARD_CONSTANTS.statusTones[project.status];

  return (
    <LayoutContainer as="article" layout="card" padding="md" gap="md">
      {project.coverImageUrl ? (
        <SafeImage
          src={project.coverImageUrl}
          alt={project.title}
          width={640}
          height={360}
          fallbackText={PROJECT_CARD_CONSTANTS.coverFallbackText}
        />
      ) : null}

      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
        <Badge tone={statusTone}>{statusLabel}</Badge>
        {project.featured ? (
          <Badge tone="primary">{PROJECT_CARD_CONSTANTS.featuredBadge}</Badge>
        ) : null}
      </LayoutContainer>

      <LayoutContainer layout="stack" gap="xs" grow>
        <Title as="h3" size="md">
          {project.title}
        </Title>
        <Text size="sm" tone="secondary">
          {project.summary}
        </Text>
      </LayoutContainer>

      <TagList tags={project.tags} maxVisible={4} />

      <LayoutContainer layout="row-wrap" align="center" gap="xs">
        <NavLink href={`/projetos/${project.slug}`} variant="button-secondary">
          {PROJECT_CARD_CONSTANTS.caseStudyAction}
        </NavLink>
        <ExternalLink
          href={project.liveUrl}
          variant="ghost"
          size="sm"
          rightIcon={<ArrowUpRight size={14} />}
        >
          {PROJECT_CARD_CONSTANTS.demoAction}
        </ExternalLink>
      </LayoutContainer>

      <RepositoryAction project={project} />
    </LayoutContainer>
  );
}
