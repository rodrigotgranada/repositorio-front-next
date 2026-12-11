import type { PublicProfile } from "@/shared/types";
import {
  getSocialNetworkMeta,
  legacyProfileToEditableLinks,
  previewSocialUrl,
  resolveProfileSocialLinks,
} from "./social-links";

describe("social-links utils", () => {
  it("builds preview URLs with fixed domain prefix and cleans handles", () => {
    expect(getSocialNetworkMeta("INSTAGRAM").baseUrl).toBe("https://instagram.com/");
    expect(previewSocialUrl("INSTAGRAM", "@rodrigo.dev")).toBe("https://instagram.com/rodrigo.dev");
    expect(previewSocialUrl("GITHUB", "https://github.com/rodrigotgranada")).toBe(
      "https://github.com/rodrigotgranada"
    );
    expect(previewSocialUrl("WHATSAPP", "+55 (53) 99999-1234")).toBe(
      "https://wa.me/5553999991234"
    );
    expect(previewSocialUrl("WEBSITE", "meusite.dev")).toBe("https://meusite.dev");
  });

  it("resolves ordered socialLinks array and falls back to legacy fields", () => {
    const baseProfile: PublicProfile = {
      id: "1",
      fullName: "Rodrigo",
      headline: "Dev",
      pitch: "P",
      bio: "B",
      location: "RS",
      availabilityStatus: "OPEN_TO_WORK",
      contactEmail: "rt@dev.com",
      githubUrl: "https://github.com/r",
      linkedinUrl: null,
      whatsappUrl: null,
      instagramUrl: null,
      twitterUrl: null,
      avatarUrl: null,
      resumePdfUrl: null,
      stacks: [],
      updatedAt: "2026-01-01T00:00:00Z",
    };

    expect(resolveProfileSocialLinks(baseProfile)).toEqual([
      { label: "GitHub", href: "https://github.com/r" },
    ]);
    expect(legacyProfileToEditableLinks(baseProfile)).toHaveLength(1);

    const withArray: PublicProfile = {
      ...baseProfile,
      socialLinks: [
        { network: "TWITTER", handle: "rod", displayOrder: 1 },
        { network: "INSTAGRAM", handle: "rod.ig", displayOrder: 0 },
      ],
    };
    expect(resolveProfileSocialLinks(withArray)).toEqual([
      { label: "Instagram", href: "https://instagram.com/rod.ig" },
      { label: "Twitter / X", href: "https://x.com/rod" },
    ]);
  });
});
