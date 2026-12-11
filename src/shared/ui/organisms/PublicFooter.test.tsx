import { render, screen } from "@testing-library/react";
import type { PublicProfile } from "@/shared/types";
import { PUBLIC_FOOTER_CONSTANTS } from "./PublicFooter.constants";
import { PublicFooter } from "./PublicFooter";

const MOCK_PROFILE: PublicProfile = {
  id: "p-1",
  fullName: "Rodrigo Granada",
  headline: "Java & Next.js",
  pitch: "Pitch",
  bio: "Bio",
  location: "RS",
  availabilityStatus: "OPEN_TO_WORK",
  contactEmail: "rodrigotgranada@gmail.com",
  githubUrl: "https://github.com/rodrigotgranada",
  linkedinUrl: "https://linkedin.com/in/rodrigo",
  whatsappUrl: null,
  instagramUrl: "https://instagram.com/rodrigo",
  twitterUrl: "https://x.com/rodrigo",
  avatarUrl: null,
  resumePdfUrl: null,
  stacks: [],
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("PublicFooter", () => {
  it("renders copyright year and stack note", () => {
    render(<PublicFooter year={2026} />);

    expect(screen.getByText(`© 2026 ${PUBLIC_FOOTER_CONSTANTS.rightsPrefix}`)).toBeInTheDocument();
    expect(screen.getByText(PUBLIC_FOOTER_CONSTANTS.stackNote)).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: PUBLIC_FOOTER_CONSTANTS.socialNavAriaLabel })
    ).not.toBeInTheDocument();
  });

  it("renders dynamic social links configured in admin profile", () => {
    render(<PublicFooter year={2026} profile={MOCK_PROFILE} />);

    expect(
      screen.getByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.github })
    ).toHaveAttribute("href", "https://github.com/rodrigotgranada");
    expect(
      screen.getByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.linkedin })
    ).toHaveAttribute("href", "https://linkedin.com/in/rodrigo");
    expect(
      screen.getByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.instagram })
    ).toHaveAttribute("href", "https://instagram.com/rodrigo");
    expect(
      screen.getByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.twitter })
    ).toHaveAttribute("href", "https://x.com/rodrigo");
    expect(
      screen.getByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.email })
    ).toHaveAttribute("href", "mailto:rodrigotgranada@gmail.com");
    expect(
      screen.queryByRole("link", { name: PUBLIC_FOOTER_CONSTANTS.channels.whatsapp })
    ).not.toBeInTheDocument();
  });
});
