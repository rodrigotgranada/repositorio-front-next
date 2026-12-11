import { render, screen } from "@testing-library/react";
import type { ProjectSummary } from "@/shared/types";
import { PROJECT_CARD_CONSTANTS } from "./ProjectCard.constants";
import { ProjectCard } from "./ProjectCard";

const BASE_PROJECT: ProjectSummary = {
  id: "proj-1",
  title: "Portal Esporte Clube Pelotas",
  slug: "esporte-clube-pelotas",
  summary: "Portal institucional e area de socios do EC Pelotas.",
  status: "IN_PRODUCTION",
  featured: true,
  published: true,
  coverImageUrl: "https://cdn.example.com/ecp.png",
  liveUrl: "https://ecpelotas.com.br",
  repositoryUrl: null,
  repositoryPrivate: true,
  repositoryNote: "Codigo privado de uso institucional do clube.",
  displayOrder: 0,
  tags: ["Java 21", "Quarkus", "Next.js", "PostgreSQL", "TailwindCSS"],
  updatedAt: "2026-01-10T00:00:00Z",
};

describe("ProjectCard", () => {
  it("renders featured project, status badge and institutional private repo note", () => {
    render(<ProjectCard project={BASE_PROJECT} />);

    expect(screen.getByRole("heading", { name: "Portal Esporte Clube Pelotas" })).toBeInTheDocument();
    expect(screen.getByText(PROJECT_CARD_CONSTANTS.statusLabels.IN_PRODUCTION)).toBeInTheDocument();
    expect(screen.getByText(PROJECT_CARD_CONSTANTS.featuredBadge)).toBeInTheDocument();
    expect(screen.getByText(PROJECT_CARD_CONSTANTS.privateRepoBadge)).toBeInTheDocument();
    expect(screen.getByText("Codigo privado de uso institucional do clube.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: PROJECT_CARD_CONSTANTS.caseStudyAction })).toHaveAttribute(
      "href",
      "/projetos/esporte-clube-pelotas"
    );
    expect(screen.getByRole("link", { name: PROJECT_CARD_CONSTANTS.demoAction })).toHaveAttribute(
      "href",
      "https://ecpelotas.com.br"
    );
  });

  it("renders public repository link when repositoryPrivate is false", () => {
    render(
      <ProjectCard
        project={{
          ...BASE_PROJECT,
          repositoryPrivate: false,
          repositoryNote: null,
          repositoryUrl: "https://github.com/rodrigotgranada/repo",
        }}
      />
    );

    expect(screen.queryByText(PROJECT_CARD_CONSTANTS.privateRepoBadge)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: PROJECT_CARD_CONSTANTS.repositoryAction })).toHaveAttribute(
      "href",
      "https://github.com/rodrigotgranada/repo"
    );
  });
});
