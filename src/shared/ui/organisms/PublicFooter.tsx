import React from "react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { PUBLIC_FOOTER_CONSTANTS } from "./PublicFooter.constants";

export interface PublicFooterProps {
  year?: number;
}

export function PublicFooter({ year = new Date().getFullYear() }: PublicFooterProps) {
  return (
    <LayoutContainer as="footer" layout="surface" padding="md">
      <LayoutContainer layout="page">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
          <Text size="sm" tone="secondary">
            © {year} {PUBLIC_FOOTER_CONSTANTS.rightsPrefix}
          </Text>
          <Text size="xs" tone="secondary">
            {PUBLIC_FOOTER_CONSTANTS.stackNote}
          </Text>
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}
