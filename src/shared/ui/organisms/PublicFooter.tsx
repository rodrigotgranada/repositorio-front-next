import React from "react";
import type { PublicProfile } from "@/shared/types";
import { ExternalLink } from "@/shared/ui/atoms/ExternalLink";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { resolveProfileSocialLinks } from "@/shared/utils/social-links";
import { PUBLIC_FOOTER_CONSTANTS } from "./PublicFooter.constants";

export interface PublicFooterProps {
  year?: number;
  profile?: PublicProfile | null;
}

function buildFooterLinks(profile: PublicProfile | null | undefined) {
  if (!profile) {
    return [];
  }
  const socialLinks = resolveProfileSocialLinks(profile);
  const emailHref = profile.contactEmail?.trim() ? `mailto:${profile.contactEmail.trim()}` : null;
  if (!emailHref) {
    return socialLinks;
  }
  return [...socialLinks, { label: PUBLIC_FOOTER_CONSTANTS.channels.email, href: emailHref }];
}

export function PublicFooter({
  year = new Date().getFullYear(),
  profile,
}: PublicFooterProps) {
  const footerLinks = buildFooterLinks(profile);

  return (
    <LayoutContainer as="footer" layout="surface" padding="md">
      <LayoutContainer layout="page" gap="sm">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
          <Text size="sm" tone="secondary">
            © {year} {PUBLIC_FOOTER_CONSTANTS.rightsPrefix}
          </Text>

          {footerLinks.length > 0 ? (
            <LayoutContainer
              as="nav"
              layout="row-wrap"
              align="center"
              gap="xs"
              ariaLabel={PUBLIC_FOOTER_CONSTANTS.socialNavAriaLabel}
            >
              {footerLinks.map((link) => (
                <ExternalLink key={`${link.label}-${link.href}`} href={link.href} variant="ghost" size="sm">
                  {link.label}
                </ExternalLink>
              ))}
            </LayoutContainer>
          ) : null}

          <Text size="xs" tone="secondary">
            {PUBLIC_FOOTER_CONSTANTS.stackNote}
          </Text>
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}
