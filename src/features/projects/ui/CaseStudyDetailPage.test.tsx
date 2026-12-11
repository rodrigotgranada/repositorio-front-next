import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG, type ProjectDetail } from "@/shared/types";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { CaseStudyDetailPage } from "./CaseStudyDetailPage";

const MOCK_DETAIL: ProjectDetail = {
  id: "proj-ecp",
  title: "Portal Esporte Clube Pelotas",
  slug: "esporte-clube-pelotas",
  summary: "Plataforma institucional com gestao de socios.",
  status: "IN_PRODUCTION",
  featured: true,
  published: true,
  coverImageUrl: "https://cdn.example.com/cover.png",
  liveUrl: "https://ecpelotas.com.br",
  repositoryUrl: null,
  repositoryPrivate: true,
  repositoryNote: "Projeto institucional privado do Esporte Clube Pelotas.",
  displayOrder: 0,
  tags: ["Java 21", "Quarkus 3", "Next.js"],
  problemStatement: "Modernizar atendimento digital de socios.",
  architectureDecisions: "Monolito modular Quarkus + Next.js ISR.",
  tradeOffs: "Uso de Quarkus Cache em vez de Redis.",
  gallery: [
    { imageUrl: "https://cdn.example.com/g1.png", caption: "Painel de socios", displayOrder: 0 },
  ],
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-02-15T12:00:00Z",
};

describe("CaseStudyDetailPage", () => {
  it("renders case study sections, private repository notice and gallery", () => {
    render(<CaseStudyDetailPage project={MOCK_DETAIL} siteConfig={DEFAULT_SITE_CONFIG} />);

    expect(screen.getByRole("heading", { name: "Portal Esporte Clube Pelotas" })).toBeInTheDocument();
    expect(screen.getByText("Modernizar atendimento digital de socios.")).toBeInTheDocument();
    expect(screen.getByText("Monolito modular Quarkus + Next.js ISR.")).toBeInTheDocument();
    expect(screen.getByText("Uso de Quarkus Cache em vez de Redis.")).toBeInTheDocument();
    expect(screen.getByText(PROJECTS_FEATURE_CONSTANTS.privateRepositoryTitle)).toBeInTheDocument();
    expect(screen.getByText("Painel de socios")).toBeInTheDocument();
  });
});
