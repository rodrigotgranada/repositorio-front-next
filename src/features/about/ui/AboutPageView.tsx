import React from "react";
import { Download, ExternalLink as ExternalIcon, MapPin } from "lucide-react";
import type { PublicExperience, PublicProfile, PublicSiteConfig } from "@/shared/types";
import { ExternalLink, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { SafeImage, SectionHeader } from "@/shared/ui/molecules";
import { ExperienceTimeline, PublicPageShell, TechStackSection } from "@/shared/ui/organisms";
import { ABOUT_CONSTANTS } from "../constants/about.constants";

export interface AboutPageViewProps {
  profile: PublicProfile | null;
  experiences: PublicExperience[];
  siteConfig: PublicSiteConfig;
}

function AboutLinks({ profile }: { profile: PublicProfile | null }) {
  if (!profile) {
    return null;
  }

  return (
    <LayoutContainer layout="row-wrap" align="center" gap="xs">
      <ExternalLink
        href={profile.resumePdfUrl}
        variant="primary"
        size="sm"
        download
        leftIcon={<Download size={14} />}
      >
        {ABOUT_CONSTANTS.resumeLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.githubUrl}
        variant="secondary"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {ABOUT_CONSTANTS.githubLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.linkedinUrl}
        variant="secondary"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {ABOUT_CONSTANTS.linkedinLabel}
      </ExternalLink>
    </LayoutContainer>
  );
}

function AboutLocationTag({ location }: { location: string | undefined }) {
  if (!location) {
    return null;
  }
  return (
    <LayoutContainer layout="row" align="center" gap="xs">
      <MapPin size={14} aria-hidden="true" />
      <Text as="span" size="xs" tone="secondary">
        {location}
      </Text>
    </LayoutContainer>
  );
}

function AboutProfileCard({ profile }: { profile: PublicProfile | null }) {
  const name = profile?.fullName || ABOUT_CONSTANTS.fallbackName;
  const bio = profile?.bio || ABOUT_CONSTANTS.fallbackBio;

  return (
    <LayoutContainer as="section" layout="card" padding="lg" gap="md" ariaLabel={name}>
      <LayoutContainer layout="row-wrap" align="center" gap="md">
        {profile?.avatarUrl ? (
          <SafeImage
            src={profile.avatarUrl}
            alt={name}
            width={140}
            height={140}
            fallbackText={ABOUT_CONSTANTS.avatarFallback}
            priority
          />
        ) : null}

        <LayoutContainer layout="stack" gap="xs" grow>
          <Title as="h1" size="xl">
            {name}
          </Title>
          {profile?.headline ? (
            <Text size="md" weight="semibold" tone="primary">
              {profile.headline}
            </Text>
          ) : null}
          <AboutLocationTag location={profile?.location} />
        </LayoutContainer>
      </LayoutContainer>

      <Text size="md" tone="secondary">
        {bio}
      </Text>

      <AboutLinks profile={profile} />
    </LayoutContainer>
  );
}

export function AboutPageView({ profile, experiences, siteConfig }: AboutPageViewProps) {
  return (
    <PublicPageShell currentPath="/sobre" siteConfig={siteConfig} profile={profile}>
      <SectionHeader
        eyebrow={ABOUT_CONSTANTS.eyebrow}
        title={ABOUT_CONSTANTS.title}
        subtitle={ABOUT_CONSTANTS.subtitle}
      />
      <AboutProfileCard profile={profile} />
      <TechStackSection stacks={profile?.stacks ?? []} />
      {siteConfig.experiencesEnabled ? <ExperienceTimeline experiences={experiences} /> : null}
    </PublicPageShell>
  );
}
