"use client";

import React from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { NavLink } from "@/shared/ui/atoms/NavLink";
import { Title } from "@/shared/ui/atoms/Title";
import { ThemeToggle } from "@/shared/ui/molecules/ThemeToggle";
import { ADMIN_SIDEBAR_CONSTANTS } from "./AdminSidebar.constants";

export interface AdminSidebarProps {
  currentPath?: string;
  userName?: string;
  onLogout: () => void;
}

export function AdminSidebar({
  currentPath = ADMIN_SIDEBAR_CONSTANTS.defaultPath,
  userName,
  onLogout,
}: AdminSidebarProps) {
  return (
    <LayoutContainer as="aside" layout="card" padding="md" gap="md" ariaLabel="Menu administrativo">
      <LayoutContainer layout="row" align="center" justify="between">
        <Title as="h2" size="md">
          {ADMIN_SIDEBAR_CONSTANTS.title}
        </Title>
        <ThemeToggle />
      </LayoutContainer>

      {userName ? (
        <LayoutContainer layout="surface" padding="sm">
          <NavLink href={ADMIN_SIDEBAR_CONSTANTS.profileHref} variant="nav">
            {userName}
          </NavLink>
        </LayoutContainer>
      ) : null}

      <LayoutContainer as="nav" layout="stack" gap="xs" ariaLabel="Navegacao administrativa">
        {ADMIN_SIDEBAR_CONSTANTS.items.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            variant="sidebar"
            active={currentPath === item.href}
          >
            {item.label}
          </NavLink>
        ))}
      </LayoutContainer>

      <LayoutContainer layout="stack" gap="xs">
        <NavLink href={ADMIN_SIDEBAR_CONSTANTS.backToSiteHref} variant="button-secondary">
          {ADMIN_SIDEBAR_CONSTANTS.backToSiteLabel}
        </NavLink>
        <Button variant="ghost" size="sm" leftIcon={<LogOut size={16} />} onClick={onLogout}>
          {ADMIN_SIDEBAR_CONSTANTS.logoutLabel}
        </Button>
      </LayoutContainer>
    </LayoutContainer>
  );
}
