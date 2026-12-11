import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { PublicFooter } from "./PublicFooter";
import { PublicHeader } from "./PublicHeader";

export interface PublicPageShellProps {
  currentPath?: string;
  children: React.ReactNode;
}

export function PublicPageShell({ currentPath = "/", children }: PublicPageShellProps) {
  return (
    <LayoutContainer layout="stack" gap="none" minScreenHeight fullWidth>
      <PublicHeader currentPath={currentPath} />
      <LayoutContainer as="main" layout="page" padding="lg" gap="lg" grow>
        {children}
      </LayoutContainer>
      <PublicFooter />
    </LayoutContainer>
  );
}
