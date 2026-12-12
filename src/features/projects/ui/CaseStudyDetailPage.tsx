import React from "react";
import { ArrowLeft, ArrowUpRight, Code2, Lock } from "lucide-react";
import type { ProjectDetail, PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Badge, ExternalLink, LayoutContainer, NavLink, Text, Title } from "@/shared/ui/atoms";
import { SafeImage, TagList } from "@/shared/ui/molecules";
import { PublicPageShell } from "@/shared/ui/organisms";
import { formatUtcDatePtBr } from "@/shared/utils/date";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { CaseStudyGallery } from "./CaseStudyGallery";

export interface CaseStudyDetailPageProps {
  project: ProjectDetail;
  siteConfig: PublicSiteConfig;
  profile?: PublicProfile | null;
}

function CaseStudyLinks({ project }: { project: ProjectDetail }) {
  return (
    <LayoutContainer layout="stack" gap="sm">
      <LayoutContainer layout="row-wrap" align="center" gap="sm">
        <ExternalLink
          href={project.liveUrl}
          variant="primary"
          size="md"
          rightIcon={<ArrowUpRight size={16} />}
        >
          {PROJECTS_FEATURE_CONSTANTS.demoLabel}
        </ExternalLink>

        {!project.repositoryPrivate ? (
          <ExternalLink
            href={project.repositoryUrl}
            variant="secondary"
            size="md"
            leftIcon={<Code2 size={16} />}
          >
            {PROJECTS_FEATURE_CONSTANTS.repositoryLabel}
          </ExternalLink>
        ) : null}
      </LayoutContainer>

      {project.repositoryPrivate ? (
        <LayoutContainer layout="surface" padding="sm" gap="xs">
          <LayoutContainer layout="row" align="center" gap="xs">
            <Lock size={14} aria-hidden="true" />
            <Text size="sm" weight="semibold" tone="primary">
              {PROJECTS_FEATURE_CONSTANTS.privateRepositoryTitle}
            </Text>
          </LayoutContainer>
          <Text size="sm" tone="secondary">
            {project.repositoryNote || PROJECTS_FEATURE_CONSTANTS.privateRepositoryFallback}
          </Text>
        </LayoutContainer>
      ) : null}
    </LayoutContainer>
  );
}

function CaseStudySection({ title, body }: { title: string; body: string }) {
  if (!body) {
    return null;
  }
  return (
    <LayoutContainer as="section" layout="card" padding="lg" gap="sm" ariaLabel={title}>
      <Title as="h2" size="lg">
        {title}
      </Title>
      <Text size="md" tone="secondary" preserveLineBreaks>
        {body}
      </Text>
    </LayoutContainer>
  );
}

export function CaseStudyDetailPage({ project, siteConfig, profile }: CaseStudyDetailPageProps) {
  const statusLabel = PROJECTS_FEATURE_CONSTANTS.statusLabels[project.status];
  const statusTone = PROJECTS_FEATURE_CONSTANTS.statusTones[project.status];
  const updatedLabel = formatUtcDatePtBr(project.updatedAt);

  return (
    <PublicPageShell currentPath={`/projetos/${project.slug}`} siteConfig={siteConfig} profile={profile}>
      <LayoutContainer layout="row" align="center">
        <NavLink href="/projetos" variant="nav">
          <LayoutContainer layout="row" align="center" gap="xs">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{PROJECTS_FEATURE_CONSTANTS.backToCatalogLabel}</span>
          </LayoutContainer>
        </NavLink>
      </LayoutContainer>

      <LayoutContainer as="article" layout="card" padding="lg" gap="md">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
          <LayoutContainer layout="row-wrap" align="center" gap="xs">
            <Badge tone={statusTone}>{statusLabel}</Badge>
            {project.featured ? (
              <Badge tone="primary">{PROJECTS_FEATURE_CONSTANTS.featuredBadge}</Badge>
            ) : null}
          </LayoutContainer>
          {updatedLabel ? (
            <Text as="span" size="xs" tone="secondary">
              {`${PROJECTS_FEATURE_CONSTANTS.updatedPrefix} ${updatedLabel}`}
            </Text>
          ) : null}
        </LayoutContainer>

        <Title as="h1" size="display">
          {project.title}
        </Title>
        <Text size="lg" tone="secondary">
          {project.summary}
        </Text>

        <TagList tags={project.tags} tone="primary" />
        <CaseStudyLinks project={project} />

        {project.coverImageUrl ? (
          <SafeImage
            src={project.coverImageUrl}
            alt={project.title}
            width={1200}
            height={675}
            fallbackText={PROJECTS_FEATURE_CONSTANTS.coverFallback}
            priority
          />
        ) : null}
      </LayoutContainer>

      <CaseStudySection title={PROJECTS_FEATURE_CONSTANTS.problemTitle} body={project.problemStatement} />
      <CaseStudySection
        title={PROJECTS_FEATURE_CONSTANTS.architectureTitle}
        body={project.architectureDecisions}
      />
      <CaseStudySection title={PROJECTS_FEATURE_CONSTANTS.tradeOffsTitle} body={project.tradeOffs} />

      <CaseStudyGallery gallery={project.gallery} projectTitle={project.title} />
    </PublicPageShell>
  );
}
