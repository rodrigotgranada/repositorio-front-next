import React from "react";
import { ArrowRight, Download, ExternalLink as ExternalIcon, MapPin } from "lucide-react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Badge, ExternalLink, LayoutContainer, NavLink, Text, Title } from "@/shared/ui/atoms";
import { SafeImage } from "@/shared/ui/molecules";
import { extractMediaFileName, resolveMediaDownloadUrl } from "@/shared/utils/sanitize";
import { resolveProfileSocialLinks } from "@/shared/utils/social-links";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";

export interface HeroSectionProps {
  profile: PublicProfile | null;
  siteConfig: PublicSiteConfig;
}

function HeroSocialLinks({ profile }: { profile: PublicProfile | null }) {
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
        variant="secondary"
        size="sm"
        download={resumeFileName ?? true}
        leftIcon={<Download size={14} />}
      >
        {PORTFOLIO_CONSTANTS.resumeLabel}
      </ExternalLink>
      {socialLinks.map((item) => (
        <ExternalLink
          key={`${item.label}-${item.href}`}
          href={item.href}
          variant="ghost"
          size="sm"
          rightIcon={<ExternalIcon size={14} />}
        >
          {item.label}
        </ExternalLink>
      ))}
    </LayoutContainer>
  );
}

function HeroActionLinks({ siteConfig }: { siteConfig: PublicSiteConfig }) {
  return (
    <LayoutContainer layout="row-wrap" align="center" gap="sm">
      {siteConfig.projectsEnabled ? (
        <NavLink href="/projetos" variant="button-secondary">
          {PORTFOLIO_CONSTANTS.ctaProjects}
        </NavLink>
      ) : null}
      {siteConfig.aboutEnabled ? (
        <NavLink href="/sobre" variant="nav">
          {PORTFOLIO_CONSTANTS.ctaAbout}
        </NavLink>
      ) : null}
      {siteConfig.contactEnabled ? (
        <NavLink href="/contato" variant="button-secondary">
          <LayoutContainer layout="row" align="center" gap="xs">
            <span>{PORTFOLIO_CONSTANTS.ctaContact}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </LayoutContainer>
        </NavLink>
      ) : null}
    </LayoutContainer>
  );
}

function HeroHeaderIdentity({ profile }: { profile: PublicProfile | null }) {
  const name = profile?.fullName || PORTFOLIO_CONSTANTS.fallbackName;
  const headline = profile?.headline || PORTFOLIO_CONSTANTS.fallbackHeadline;

  return (
    <LayoutContainer layout="row-wrap" align="center" gap="md">
      {profile?.avatarUrl ? (
        <SafeImage
          src={profile.avatarUrl}
          alt={`${name} — ${PORTFOLIO_CONSTANTS.avatarAltSuffix}`}
          width={120}
          height={120}
          fallbackText={PORTFOLIO_CONSTANTS.avatarFallback}
          priority
        />
      ) : null}
      <LayoutContainer layout="stack" gap="xs" grow>
        <Title as="h1" size="display">
          {name}
        </Title>
        <Text size="lg" weight="semibold" tone="primary">
          {headline}
        </Text>
      </LayoutContainer>
    </LayoutContainer>
  );
}

export function HeroSection({ profile, siteConfig }: HeroSectionProps) {
  const status = profile?.availabilityStatus ?? "OPEN_TO_WORK";
  const name = profile?.fullName || PORTFOLIO_CONSTANTS.fallbackName;
  const pitch = profile?.pitch || PORTFOLIO_CONSTANTS.fallbackPitch;

  return (
    <LayoutContainer as="section" layout="card" padding="lg" gap="md" ariaLabel={name}>
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <Badge tone={PORTFOLIO_CONSTANTS.availabilityTones[status]}>
          {PORTFOLIO_CONSTANTS.availabilityLabels[status]}
        </Badge>
        {profile?.location ? (
          <LayoutContainer layout="row" align="center" gap="xs">
            <MapPin size={14} aria-hidden="true" />
            <Text as="span" size="xs" tone="secondary">
              {profile.location}
            </Text>
          </LayoutContainer>
        ) : null}
      </LayoutContainer>

      <HeroHeaderIdentity profile={profile} />

      <Text size="md" tone="secondary" preserveLineBreaks>
        {pitch}
      </Text>

      <HeroActionLinks siteConfig={siteConfig} />
      <HeroSocialLinks profile={profile} />
    </LayoutContainer>
  );
}
