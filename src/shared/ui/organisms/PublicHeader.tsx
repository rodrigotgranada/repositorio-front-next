"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { NavLink } from "@/shared/ui/atoms/NavLink";
import { ThemeToggle } from "@/shared/ui/molecules/ThemeToggle";
import { PUBLIC_HEADER_CONSTANTS } from "./PublicHeader.constants";

export interface PublicHeaderProps {
  currentPath?: string;
}

export function PublicHeader({ currentPath = "/" }: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            gap="md"
            visibility="desktop-only"
            ariaLabel="Navegacao principal"
          >
            {PUBLIC_HEADER_CONSTANTS.links.map((item) => (
              <NavLink key={item.href} href={item.href} active={currentPath === item.href}>
                {item.label}
              </NavLink>
            ))}
            <NavLink href={PUBLIC_HEADER_CONSTANTS.adminHref} variant="button-secondary">
              {PUBLIC_HEADER_CONSTANTS.adminLabel}
            </NavLink>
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
            {PUBLIC_HEADER_CONSTANTS.links.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                variant="sidebar"
                active={currentPath === item.href}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink href={PUBLIC_HEADER_CONSTANTS.adminHref} variant="button-secondary">
              {PUBLIC_HEADER_CONSTANTS.adminLabel}
            </NavLink>
          </LayoutContainer>
        ) : null}
      </LayoutContainer>
    </LayoutContainer>
  );
}
