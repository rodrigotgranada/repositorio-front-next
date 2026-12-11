import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG, type PublicExperience, type PublicProfile } from "@/shared/types";
import { ABOUT_CONSTANTS } from "../constants/about.constants";
import { AboutPageView } from "./AboutPageView";

const MOCK_PROFILE: PublicProfile = {
  id: "prof-1",
  fullName: "Rodrigo Granada",
  headline: "Engenheiro Full Stack",
  pitch: "Pitch",
  bio: "Experiencia solida com arquitetura Java 21 e Next.js.",
  location: "Pelotas, RS",
  availabilityStatus: "OPEN_TO_WORK",
  contactEmail: "rodrigo@example.com",
  githubUrl: "https://github.com/rodrigotgranada",
  linkedinUrl: null,
  whatsappUrl: null,
  instagramUrl: null,
  twitterUrl: null,
  avatarUrl: null,
  resumePdfUrl: "https://cdn.example.com/cv.pdf",
  stacks: [{ category: "Backend", name: "Quarkus", displayOrder: 0 }],
  updatedAt: "2026-01-01T00:00:00Z",
};

const MOCK_EXP: PublicExperience[] = [
  {
    id: "e1",
    title: "Dev Java",
    organization: "Tech",
    type: "WORK",
    location: "Remoto",
    startDate: "2024-01-01T00:00:00Z",
    endDate: null,
    current: true,
    description: "Atuacao backend.",
    highlights: "Java 21",
    displayOrder: 0,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
];

describe("AboutPageView", () => {
  it("renders biography, CV link, stack and timeline when enabled", () => {
    render(
      <AboutPageView
        profile={MOCK_PROFILE}
        experiences={MOCK_EXP}
        siteConfig={DEFAULT_SITE_CONFIG}
      />
    );

    expect(screen.getByText("Experiencia solida com arquitetura Java 21 e Next.js.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: ABOUT_CONSTANTS.resumeLabel })).toHaveAttribute(
      "href",
      "https://cdn.example.com/cv.pdf"
    );
    expect(screen.getByRole("link", { name: ABOUT_CONSTANTS.resumeLabel })).toHaveAttribute(
      "download",
      "cv.pdf"
    );
    expect(screen.getByText("Quarkus")).toBeInTheDocument();
    expect(screen.getByText("Dev Java")).toBeInTheDocument();
  });

  it("hides experiences section when experiencesEnabled is false", () => {
    render(
      <AboutPageView
        profile={null}
        experiences={MOCK_EXP}
        siteConfig={{
          projectsEnabled: true,
          aboutEnabled: true,
          experiencesEnabled: false,
          contactEnabled: true,
          adminLinkEnabled: true,
        }}
      />
    );

    expect(screen.getByText(ABOUT_CONSTANTS.fallbackBio)).toBeInTheDocument();
    expect(screen.queryByText("Dev Java")).not.toBeInTheDocument();
  });
});
