import { render, screen } from "@testing-library/react";
import type { ProjectSummary } from "@/shared/types";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";
import { FeaturedProjectsSection } from "./FeaturedProjectsSection";

const MOCK_PROJECT: ProjectSummary = {
  id: "p1",
  title: "Case Arquitetural",
  slug: "case-arquitetural",
  summary: "Resumo do case",
  status: "IN_PRODUCTION",
  featured: true,
  published: true,
  coverImageUrl: null,
  liveUrl: null,
  repositoryUrl: null,
  repositoryPrivate: false,
  repositoryNote: null,
  displayOrder: 0,
  tags: ["Java 21"],
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("FeaturedProjectsSection", () => {
  it("renders featured project cards and all-projects link", () => {
    render(<FeaturedProjectsSection projects={[MOCK_PROJECT]} />);

    expect(screen.getByText("Case Arquitetural")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: PORTFOLIO_CONSTANTS.viewAllProjects })).toHaveAttribute(
      "href",
      "/projetos"
    );
  });

  it("renders empty state when project list is empty", () => {
    render(<FeaturedProjectsSection projects={[]} />);
    expect(screen.getByText(PORTFOLIO_CONSTANTS.emptyProjectsTitle)).toBeInTheDocument();
  });
});
