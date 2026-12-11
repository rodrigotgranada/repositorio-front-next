import React from "react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { PublicFooter } from "./PublicFooter";
import { PublicHeader } from "./PublicHeader";

export interface PublicPageShellProps {
  currentPath?: string;
  siteConfig?: PublicSiteConfig;
  profile?: PublicProfile | null;
  children: React.ReactNode;
}

export function PublicPageShell({
  currentPath = "/",
  siteConfig,
  profile,
  children,
}: PublicPageShellProps) {
  return (
    <LayoutContainer layout="stack" gap="none" minScreenHeight fullWidth>
      <PublicHeader currentPath={currentPath} siteConfig={siteConfig} />
      <LayoutContainer as="main" layout="page" padding="lg" gap="lg" grow>
        {children}
      </LayoutContainer>
      <PublicFooter profile={profile} />
    </LayoutContainer>
  );
}
