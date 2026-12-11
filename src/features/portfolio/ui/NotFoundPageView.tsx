import React from "react";
import { ArrowLeft, Compass } from "lucide-react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Badge, LayoutContainer, NavLink, Text, Title } from "@/shared/ui/atoms";
import { PublicPageShell } from "@/shared/ui/organisms";
import { NOT_FOUND_FEATURE_CONSTANTS } from "../constants/not-found.constants";

export interface NotFoundPageViewProps {
  siteConfig: PublicSiteConfig;
  profile?: PublicProfile | null;
}

function NotFoundShortcuts({ siteConfig }: { siteConfig: PublicSiteConfig }) {
  const activeShortcuts = NOT_FOUND_FEATURE_CONSTANTS.shortcuts.filter(
    (item) => siteConfig[item.moduleKey]
  );

  return (
    <LayoutContainer layout="row-wrap" align="center" gap="sm">
      <NavLink href="/" variant="button-secondary">
        <LayoutContainer layout="row" align="center" gap="xs">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{NOT_FOUND_FEATURE_CONSTANTS.backHomeLabel}</span>
        </LayoutContainer>
      </NavLink>

      {activeShortcuts.map((shortcut) => (
        <NavLink key={shortcut.href} href={shortcut.href} variant="nav">
          {shortcut.label}
        </NavLink>
      ))}
    </LayoutContainer>
  );
}

export function NotFoundPageView({ siteConfig, profile }: NotFoundPageViewProps) {
  return (
    <PublicPageShell currentPath="/404" siteConfig={siteConfig} profile={profile}>
      <LayoutContainer
        as="section"
        layout="card"
        padding="lg"
        gap="md"
        ariaLabel={NOT_FOUND_FEATURE_CONSTANTS.title}
      >
        <LayoutContainer layout="row" align="center" gap="xs">
          <Compass size={20} aria-hidden="true" />
          <Badge tone="warning">{NOT_FOUND_FEATURE_CONSTANTS.badge}</Badge>
        </LayoutContainer>

        <Title as="h1" size="display">
          {NOT_FOUND_FEATURE_CONSTANTS.title}
        </Title>

        <Text size="lg" tone="secondary">
          {NOT_FOUND_FEATURE_CONSTANTS.subtitle}
        </Text>

        <Text size="sm" tone="secondary">
          {NOT_FOUND_FEATURE_CONSTANTS.hint}
        </Text>

        <NotFoundShortcuts siteConfig={siteConfig} />
      </LayoutContainer>
    </PublicPageShell>
  );
}
