import React from "react";
import type { PublicProfile } from "@/shared/types";
import { ExternalLink } from "@/shared/ui/atoms/ExternalLink";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { PUBLIC_FOOTER_CONSTANTS } from "./PublicFooter.constants";

export interface PublicFooterProps {
  year?: number;
  profile?: PublicProfile | null;
}

function buildSocialLinks(profile: PublicProfile | null | undefined) {
  if (!profile) {
    return [];
  }
  const emailHref = profile.contactEmail?.trim() ? `mailto:${profile.contactEmail.trim()}` : null;
  return [
    { label: PUBLIC_FOOTER_CONSTANTS.channels.github, href: profile.githubUrl },
    { label: PUBLIC_FOOTER_CONSTANTS.channels.linkedin, href: profile.linkedinUrl },
    { label: PUBLIC_FOOTER_CONSTANTS.channels.whatsapp, href: profile.whatsappUrl },
    { label: PUBLIC_FOOTER_CONSTANTS.channels.instagram, href: profile.instagramUrl },
    { label: PUBLIC_FOOTER_CONSTANTS.channels.twitter, href: profile.twitterUrl },
    { label: PUBLIC_FOOTER_CONSTANTS.channels.email, href: emailHref },
  ].filter((item) => Boolean(item.href && item.href.trim()));
}

export function PublicFooter({
  year = new Date().getFullYear(),
  profile,
}: PublicFooterProps) {
  const socialLinks = buildSocialLinks(profile);

  return (
    <LayoutContainer as="footer" layout="surface" padding="md">
      <LayoutContainer layout="page" gap="sm">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
          <Text size="sm" tone="secondary">
            © {year} {PUBLIC_FOOTER_CONSTANTS.rightsPrefix}
          </Text>

          {socialLinks.length > 0 ? (
            <LayoutContainer
              as="nav"
              layout="row-wrap"
              align="center"
              gap="xs"
              ariaLabel={PUBLIC_FOOTER_CONSTANTS.socialNavAriaLabel}
            >
              {socialLinks.map((link) => (
                <ExternalLink key={link.label} href={link.href} variant="ghost" size="sm">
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
