"use client";

import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { NavLink } from "@/shared/ui/atoms/NavLink";
import { ThemeToggle } from "@/shared/ui/molecules/ThemeToggle";
import { PUBLIC_HEADER_CONSTANTS } from "./PublicHeader.constants";

export interface PublicHeaderProps {
  currentPath?: string;
}

export function PublicHeader({ currentPath = "/" }: PublicHeaderProps) {
  return (
    <LayoutContainer as="header" layout="surface" padding="sm">
      <LayoutContainer layout="page">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="md">
          <NavLink href={PUBLIC_HEADER_CONSTANTS.brandHref} variant="brand">
            {PUBLIC_HEADER_CONSTANTS.brandTitle}
          </NavLink>

          <LayoutContainer as="nav" layout="row-wrap" align="center" gap="md" ariaLabel="Navegacao principal">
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
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}
