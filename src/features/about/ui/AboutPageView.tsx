import React from "react";
import { Download, ExternalLink as ExternalIcon, MapPin } from "lucide-react";
import type { PublicExperience, PublicProfile, PublicSiteConfig } from "@/shared/types";
import { ExternalLink, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { SafeImage, SectionHeader } from "@/shared/ui/molecules";
import { ExperienceTimeline, PublicPageShell, TechStackSection } from "@/shared/ui/organisms";
import { extractMediaFileName, resolveMediaDownloadUrl } from "@/shared/utils/sanitize";
import { resolveProfileSocialLinks } from "@/shared/utils/social-links";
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
  const socialLinks = resolveProfileSocialLinks(profile);
  const resumeHref = resolveMediaDownloadUrl(profile.resumePdfUrl);
  const resumeFileName = extractMediaFileName(profile.resumePdfUrl);

  return (
    <LayoutContainer layout="row-wrap" align="center" gap="xs">
      <ExternalLink
        href={resumeHref}
        variant="primary"
        size="sm"
        download={resumeFileName ?? true}
        leftIcon={<Download size={14} />}
      >
        {ABOUT_CONSTANTS.resumeLabel}
      </ExternalLink>
      {socialLinks.map((item) => (
        <ExternalLink
          key={`${item.label}-${item.href}`}
          href={item.href}
          variant="secondary"
          size="sm"
          rightIcon={<ExternalIcon size={14} />}
        >
          {item.label}
        </ExternalLink>
      ))}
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

      <Text size="md" tone="secondary" preserveLineBreaks>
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
