import type { ProfileSocialLink, PublicProfile, SocialNetwork } from "@/shared/types";

export interface SocialNetworkMeta {
  value: SocialNetwork;
  label: string;
  baseUrl: string;
  placeholder: string;
}

export const SOCIAL_NETWORK_OPTIONS: SocialNetworkMeta[] = [
  { value: "INSTAGRAM", label: "Instagram", baseUrl: "https://instagram.com/", placeholder: "seu.usuario" },
  { value: "GITHUB", label: "GitHub", baseUrl: "https://github.com/", placeholder: "seu-usuario" },
  { value: "LINKEDIN", label: "LinkedIn", baseUrl: "https://linkedin.com/in/", placeholder: "seu-perfil" },
  { value: "WHATSAPP", label: "WhatsApp", baseUrl: "https://wa.me/", placeholder: "5553999999999" },
  { value: "TWITTER", label: "Twitter / X", baseUrl: "https://x.com/", placeholder: "seu_arroba" },
  { value: "YOUTUBE", label: "YouTube", baseUrl: "https://youtube.com/@", placeholder: "seu-canal" },
  { value: "WEBSITE", label: "Site / Outro", baseUrl: "https://", placeholder: "meusite.com.br" },
];

const META_MAP = new Map<SocialNetwork, SocialNetworkMeta>(
  SOCIAL_NETWORK_OPTIONS.map((item) => [item.value, item])
);

export function getSocialNetworkMeta(network: SocialNetwork): SocialNetworkMeta {
  return META_MAP.get(network) ?? SOCIAL_NETWORK_OPTIONS[0];
}

export function previewSocialUrl(network: SocialNetwork, rawHandle: string): string {
  const trimmed = rawHandle.trim();
  if (!trimmed) {
    return "";
  }
  if (network === "WHATSAPP") {
    const digits = trimmed.replace(/\D/g, "");
    return digits ? `https://wa.me/${digits}` : "";
  }
  if (network === "WEBSITE") {
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    return `https://${trimmed.replace(/^\/+/, "")}`;
  }
  const meta = getSocialNetworkMeta(network);
  const cleanHandle = trimmed
    .replace(/^https?:\/\/(www\.)?[^/]+\//i, "")
    .replace(/^[@/]+/, "")
    .replace(/\/+$/, "");
  return cleanHandle ? `${meta.baseUrl}${cleanHandle}` : "";
}

export interface ResolvedSocialLink {
  label: string;
  href: string;
}

function legacyFallbackLinks(profile: PublicProfile): ResolvedSocialLink[] {
  const candidates = [
    { label: "GitHub", href: profile.githubUrl },
    { label: "LinkedIn", href: profile.linkedinUrl },
    { label: "WhatsApp", href: profile.whatsappUrl },
    { label: "Instagram", href: profile.instagramUrl },
    { label: "Twitter / X", href: profile.twitterUrl },
  ];
  return candidates.filter((item): item is ResolvedSocialLink => Boolean(item.href?.trim()));
}

export function resolveProfileSocialLinks(
  profile: PublicProfile | null | undefined
): ResolvedSocialLink[] {
  if (!profile) {
    return [];
  }
  if (profile.socialLinks && profile.socialLinks.length > 0) {
    return [...profile.socialLinks]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((item) => {
        const meta = getSocialNetworkMeta(item.network);
        const href = item.url?.trim() || previewSocialUrl(item.network, item.handle);
        return { label: item.label || meta.label, href };
      })
      .filter((item) => Boolean(item.href));
  }
  return legacyFallbackLinks(profile);
}

export function legacyProfileToEditableLinks(profile: PublicProfile): ProfileSocialLink[] {
  const pairs: Array<{ network: SocialNetwork; url: string | null }> = [
    { network: "GITHUB", url: profile.githubUrl },
    { network: "LINKEDIN", url: profile.linkedinUrl },
    { network: "WHATSAPP", url: profile.whatsappUrl },
    { network: "INSTAGRAM", url: profile.instagramUrl },
    { network: "TWITTER", url: profile.twitterUrl },
  ];
  return pairs
    .filter((pair) => Boolean(pair.url?.trim()))
    .map((pair, idx) => ({
      network: pair.network,
      handle: pair.url!.trim(),
      url: pair.url!.trim(),
      displayOrder: idx,
    }));
}
