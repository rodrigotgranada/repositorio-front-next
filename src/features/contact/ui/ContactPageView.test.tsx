import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG, type PublicProfile } from "@/shared/types";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { ContactPageView } from "./ContactPageView";

const MOCK_PROFILE: PublicProfile = {
  id: "prof-1",
  fullName: "Rodrigo",
  headline: "Dev",
  pitch: "Pitch",
  bio: "Bio",
  location: "RS",
  availabilityStatus: "OPEN_TO_WORK",
  contactEmail: "contato@rodrigo.dev",
  githubUrl: "https://github.com/rodrigotgranada",
  linkedinUrl: null,
  whatsappUrl: null,
  instagramUrl: "https://instagram.com/rodrigo",
  twitterUrl: "https://x.com/rodrigo",
  avatarUrl: null,
  resumePdfUrl: null,
  stacks: [],
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("ContactPageView", () => {
  it("renders contact form and alternative channels", () => {
    render(<ContactPageView profile={MOCK_PROFILE} siteConfig={DEFAULT_SITE_CONFIG} />);

    expect(screen.getByText(CONTACT_CONSTANTS.pageTitle)).toBeInTheDocument();
    expect(screen.getByRole("form", { name: CONTACT_CONSTANTS.formAriaLabel })).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: CONTACT_CONSTANTS.githubLabel })
    ).toHaveLength(2);
    expect(
      screen.getAllByRole("link", { name: CONTACT_CONSTANTS.instagramLabel })
    ).toHaveLength(2);
    expect(
      screen.getAllByRole("link", { name: CONTACT_CONSTANTS.twitterLabel })
    ).toHaveLength(2);
  });
});
