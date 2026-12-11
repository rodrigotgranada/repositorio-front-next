"use client";

import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms";
import { LoadingState, SectionHeader } from "@/shared/ui/molecules";
import { AdminSidebar } from "@/shared/ui/organisms";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminSession } from "../hooks/useAdminSession";

export interface GestaoShellProps {
  currentPath: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function GestaoShell({
  currentPath,
  title,
  subtitle,
  action,
  children,
}: GestaoShellProps) {
  const session = useAdminSession();

  if (!session.isReady) {
    return (
      <LayoutContainer layout="page" padding="lg">
        <LoadingState label={ADMIN_CONSTANTS.checkingSession} />
      </LayoutContainer>
    );
  }

  return (
    <LayoutContainer layout="page" padding="md">
      <LayoutContainer layout="admin-shell" gap="md">
        <AdminSidebar
          currentPath={currentPath}
          userName={session.user?.name}
          onLogout={session.logout}
        />
        <LayoutContainer as="main" layout="stack" gap="md" grow>
          <SectionHeader title={title} subtitle={subtitle} action={action} />
          {children}
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}
