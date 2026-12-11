"use client";

import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { DEFAULT_SITE_CONFIG, type PublicSiteConfig } from "@/shared/types";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { NavLink } from "@/shared/ui/atoms/NavLink";
import { ThemeToggle } from "@/shared/ui/molecules/ThemeToggle";
import { PUBLIC_HEADER_CONSTANTS, type PublicNavItem } from "./PublicHeader.constants";

export interface PublicHeaderProps {
  currentPath?: string;
  siteConfig?: PublicSiteConfig;
}

function isRouteActive(activePath: string, targetHref: string): boolean {
  if (targetHref === "/") {
    return activePath === "/";
  }
  return activePath === targetHref || activePath.startsWith(`${targetHref}/`);
}

function resolveVisibleLinks(siteConfig: PublicSiteConfig): PublicNavItem[] {
  return PUBLIC_HEADER_CONSTANTS.links.filter((item) => {
    if (!item.moduleKey) {
      return true;
    }
    return siteConfig[item.moduleKey];
  });
}

export function PublicHeader(rawProps: PublicHeaderProps) {
  const currentPath = rawProps.currentPath ?? "/";
  const siteConfig = rawProps.siteConfig ?? DEFAULT_SITE_CONFIG;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const activePath = pathname || currentPath;
  const visibleLinks = resolveVisibleLinks(siteConfig);

  return (
    <LayoutContainer as="header" layout="surface" padding="sm">
      <LayoutContainer layout="page" gap="sm">
        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <NavLink href={PUBLIC_HEADER_CONSTANTS.brandHref} variant="brand">
            {PUBLIC_HEADER_CONSTANTS.brandTitle}
          </NavLink>

          <LayoutContainer
            as="nav"
            layout="row"
            align="center"
            gap="xs"
            visibility="desktop-only"
            ariaLabel="Navegacao principal"
          >
            {visibleLinks.map((item) => (
              <NavLink key={item.href} href={item.href} active={isRouteActive(activePath, item.href)}>
                {item.label}
              </NavLink>
            ))}
            {siteConfig.adminLinkEnabled ? (
              <NavLink
                href={PUBLIC_HEADER_CONSTANTS.adminHref}
                variant="button-secondary"
                active={isRouteActive(activePath, PUBLIC_HEADER_CONSTANTS.adminHref)}
              >
                {PUBLIC_HEADER_CONSTANTS.adminLabel}
              </NavLink>
            ) : null}
            <ThemeToggle />
          </LayoutContainer>

          <LayoutContainer layout="row" align="center" gap="xs" visibility="mobile-only">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              ariaLabel={
                mobileMenuOpen
                  ? PUBLIC_HEADER_CONSTANTS.closeMenuLabel
                  : PUBLIC_HEADER_CONSTANTS.openMenuLabel
              }
              leftIcon={mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            />
          </LayoutContainer>
        </LayoutContainer>

        {mobileMenuOpen ? (
          <LayoutContainer
            as="nav"
            layout="stack"
            gap="xs"
            padding="sm"
            visibility="mobile-only"
            ariaLabel="Menu mobile"
          >
            {visibleLinks.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                variant="sidebar"
                active={isRouteActive(activePath, item.href)}
              >
                {item.label}
              </NavLink>
            ))}
            {siteConfig.adminLinkEnabled ? (
              <NavLink
                href={PUBLIC_HEADER_CONSTANTS.adminHref}
                variant="button-secondary"
                active={isRouteActive(activePath, PUBLIC_HEADER_CONSTANTS.adminHref)}
              >
                {PUBLIC_HEADER_CONSTANTS.adminLabel}
              </NavLink>
            ) : null}
          </LayoutContainer>
        ) : null}
      </LayoutContainer>
    </LayoutContainer>
  );
}
