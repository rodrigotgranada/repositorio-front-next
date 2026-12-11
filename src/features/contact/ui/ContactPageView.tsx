import React from "react";
import { ExternalLink as ExternalIcon, Mail } from "lucide-react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { ExternalLink, LayoutContainer } from "@/shared/ui/atoms";
import { SectionHeader } from "@/shared/ui/molecules";
import { PublicPageShell } from "@/shared/ui/organisms";
import { resolveProfileSocialLinks } from "@/shared/utils/social-links";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { ContactFormView } from "./ContactFormView";

export interface ContactPageViewProps {
  profile: PublicProfile | null;
  siteConfig: PublicSiteConfig;
}

function ContactChannelsCard({ profile }: { profile: PublicProfile | null }) {
  if (!profile) {
    return null;
  }
  const socialLinks = resolveProfileSocialLinks(profile);

  return (
    <LayoutContainer as="section" layout="card" padding="lg" gap="md" ariaLabel={CONTACT_CONSTANTS.channelsTitle}>
      <SectionHeader
        title={CONTACT_CONSTANTS.channelsTitle}
        subtitle={CONTACT_CONSTANTS.channelsSubtitle}
      />
      <LayoutContainer layout="row-wrap" align="center" gap="sm">
        {profile.contactEmail ? (
          <ExternalLink
            href={`mailto:${profile.contactEmail}`}
            variant="secondary"
            size="sm"
            leftIcon={<Mail size={14} />}
          >
            {CONTACT_CONSTANTS.emailLabel}
          </ExternalLink>
        ) : null}
        {socialLinks.map((item) => (
          <ExternalLink
            key={`${item.label}-${item.href}`}
            href={item.href}
            variant="secondary"
            size="sm"
            rightIcon={<ExternalIcon size={14} />}
          >
            {item.label}
          </ExternalLink>
        ))}
      </LayoutContainer>
    </LayoutContainer>
  );
}

export function ContactPageView({ profile, siteConfig }: ContactPageViewProps) {
  return (
    <PublicPageShell currentPath="/contato" siteConfig={siteConfig} profile={profile}>
      <SectionHeader
        eyebrow={CONTACT_CONSTANTS.eyebrow}
        title={CONTACT_CONSTANTS.pageTitle}
        subtitle={CONTACT_CONSTANTS.pageSubtitle}
      />
      <ContactFormView />
      <ContactChannelsCard profile={profile} />
    </PublicPageShell>
  );
}
