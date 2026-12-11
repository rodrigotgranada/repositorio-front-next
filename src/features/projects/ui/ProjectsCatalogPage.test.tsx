import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DEFAULT_SITE_CONFIG, type ProjectSummary } from "@/shared/types";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { ProjectsCatalogPage } from "./ProjectsCatalogPage";

const MOCK_PROJECTS: ProjectSummary[] = [
  {
    id: "p1",
    title: "Portal EC Pelotas",
    slug: "ec-pelotas",
    summary: "Portal oficial",
    status: "IN_PRODUCTION",
    featured: true,
    published: true,
    coverImageUrl: null,
    liveUrl: null,
    repositoryUrl: null,
    repositoryPrivate: true,
    repositoryNote: "Privado",
    displayOrder: 0,
    tags: ["Next.js"],
    updatedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "p2",
    title: "API Financeira Quarkus",
    slug: "api-financeira",
    summary: "Servicos Java 21",
    status: "IN_PRODUCTION",
    featured: false,
    published: true,
    coverImageUrl: null,
    liveUrl: null,
    repositoryUrl: null,
    repositoryPrivate: false,
    repositoryNote: null,
    displayOrder: 1,
    tags: ["Java 21"],
    updatedAt: "2026-01-01T00:00:00Z",
  },
];

describe("ProjectsCatalogPage", () => {
  it("filters rendered project cards by tag button and search input", async () => {
    const user = userEvent.setup();
    render(<ProjectsCatalogPage projects={MOCK_PROJECTS} siteConfig={DEFAULT_SITE_CONFIG} />);

    expect(screen.getByText("Portal EC Pelotas")).toBeInTheDocument();
    expect(screen.getByText("API Financeira Quarkus")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Java 21" }));
    expect(screen.queryByText("Portal EC Pelotas")).not.toBeInTheDocument();
    expect(screen.getByText("API Financeira Quarkus")).toBeInTheDocument();

    await user.type(screen.getByLabelText(PROJECTS_FEATURE_CONSTANTS.searchAriaLabel), "inexistente");
    expect(screen.getByText(PROJECTS_FEATURE_CONSTANTS.emptyCatalogTitle)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: PROJECTS_FEATURE_CONSTANTS.clearFiltersLabel }));
    expect(screen.getByText("Portal EC Pelotas")).toBeInTheDocument();
  });
});
