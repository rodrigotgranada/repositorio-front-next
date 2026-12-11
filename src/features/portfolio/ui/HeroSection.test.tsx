import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG, type PublicProfile } from "@/shared/types";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";
import { HeroSection } from "./HeroSection";

const MOCK_PROFILE: PublicProfile = {
  id: "prof-1",
  fullName: "Rodrigo Granada",
  headline: "Arquiteto Java & Next.js",
  pitch: "Sistemas resilientes com Java 21 e Quarkus.",
  bio: "Bio completa",
  location: "Pelotas, RS",
  availabilityStatus: "FREELANCE",
  contactEmail: "rodrigo@example.com",
  githubUrl: "https://github.com/rodrigotgranada",
  linkedinUrl: "https://linkedin.com/in/rodrigo",
  whatsappUrl: null,
  instagramUrl: null,
  twitterUrl: null,
  avatarUrl: "https://cdn.example.com/avatar.png",
  resumePdfUrl: "https://cdn.example.com/cv.pdf",
  stacks: [],
  updatedAt: "2026-01-10T00:00:00Z",
};

describe("HeroSection", () => {
  it("renders profile info, CV download and enabled navigation CTAs", () => {
    render(<HeroSection profile={MOCK_PROFILE} siteConfig={DEFAULT_SITE_CONFIG} />);

    expect(screen.getByRole("heading", { name: "Rodrigo Granada" })).toBeInTheDocument();
    expect(screen.getByText("Arquiteto Java & Next.js")).toBeInTheDocument();
    expect(screen.getByText(PORTFOLIO_CONSTANTS.availabilityLabels.FREELANCE)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: PORTFOLIO_CONSTANTS.resumeLabel })).toHaveAttribute(
      "href",
      "https://cdn.example.com/cv.pdf"
    );
    expect(screen.getByRole("link", { name: PORTFOLIO_CONSTANTS.resumeLabel })).toHaveAttribute(
      "download",
      "cv.pdf"
    );
    expect(screen.getByRole("link", { name: PORTFOLIO_CONSTANTS.ctaProjects })).toBeInTheDocument();
  });

  it("renders fallback content when profile is null and hides disabled CTAs", () => {
    render(
      <HeroSection
        profile={null}
        siteConfig={{
          projectsEnabled: false,
          aboutEnabled: false,
          experiencesEnabled: false,
          contactEnabled: false,
          adminLinkEnabled: false,
        }}
      />
    );

    expect(screen.getByRole("heading", { name: PORTFOLIO_CONSTANTS.fallbackName })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PORTFOLIO_CONSTANTS.ctaProjects })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PORTFOLIO_CONSTANTS.ctaContact })).not.toBeInTheDocument();
  });
});
