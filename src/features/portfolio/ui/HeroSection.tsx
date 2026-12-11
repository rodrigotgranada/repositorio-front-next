import React from "react";
import { ArrowRight, Download, ExternalLink as ExternalIcon, MapPin } from "lucide-react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Badge, ExternalLink, LayoutContainer, NavLink, Text, Title } from "@/shared/ui/atoms";
import { SafeImage } from "@/shared/ui/molecules";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";

export interface HeroSectionProps {
  profile: PublicProfile | null;
  siteConfig: PublicSiteConfig;
}

function HeroSocialLinks({ profile }: { profile: PublicProfile | null }) {
  if (!profile) {
    return null;
  }

  return (
    <LayoutContainer layout="row-wrap" align="center" gap="xs">
      <ExternalLink
        href={profile.resumePdfUrl}
        variant="secondary"
        size="sm"
        download
        leftIcon={<Download size={14} />}
      >
        {PORTFOLIO_CONSTANTS.resumeLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.githubUrl}
        variant="ghost"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {PORTFOLIO_CONSTANTS.githubLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.linkedinUrl}
        variant="ghost"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {PORTFOLIO_CONSTANTS.linkedinLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.whatsappUrl}
        variant="ghost"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {PORTFOLIO_CONSTANTS.whatsappLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.instagramUrl}
        variant="ghost"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {PORTFOLIO_CONSTANTS.instagramLabel}
      </ExternalLink>
      <ExternalLink
        href={profile.twitterUrl}
        variant="ghost"
        size="sm"
        rightIcon={<ExternalIcon size={14} />}
      >
        {PORTFOLIO_CONSTANTS.twitterLabel}
      </ExternalLink>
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

      <Text size="md" tone="secondary">
        {pitch}
      </Text>

      <HeroActionLinks siteConfig={siteConfig} />
      <HeroSocialLinks profile={profile} />
    </LayoutContainer>
  );
}
