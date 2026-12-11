import { act, renderHook } from "@testing-library/react";
import type { ProjectSummary } from "@/shared/types";
import { useProjectsFilter } from "./useProjectsFilter";

const PROJECTS: ProjectSummary[] = [
  {
    id: "1",
    title: "Portal EC Pelotas",
    slug: "ec-pelotas",
    summary: "Portal oficial e gestao de socios",
    status: "IN_PRODUCTION",
    featured: true,
    published: true,
    coverImageUrl: null,
    liveUrl: null,
    repositoryUrl: null,
    repositoryPrivate: true,
    repositoryNote: null,
    displayOrder: 0,
    tags: ["Java 21", "Next.js"],
    updatedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Gateway Pagamentos",
    slug: "gateway-pagamentos",
    summary: "Orquestrador Quarkus com Virtual Threads",
    status: "IN_PRODUCTION",
    featured: false,
    published: true,
    coverImageUrl: null,
    liveUrl: null,
    repositoryUrl: null,
    repositoryPrivate: false,
    repositoryNote: null,
    displayOrder: 1,
    tags: ["Java 21", "Quarkus 3"],
    updatedAt: "2026-01-01T00:00:00Z",
  },
];

describe("useProjectsFilter", () => {
  it("filters by tag toggle, search term and clears filters", () => {
    const { result } = renderHook(() => useProjectsFilter(PROJECTS));

    expect(result.current.availableTags).toEqual(["Java 21", "Next.js", "Quarkus 3"]);
    expect(result.current.filteredProjects).toHaveLength(2);

    act(() => result.current.selectTag("Quarkus 3"));
    expect(result.current.filteredProjects).toHaveLength(1);
    expect(result.current.filteredProjects[0].slug).toBe("gateway-pagamentos");

    act(() => result.current.selectTag("Quarkus 3"));
    expect(result.current.filteredProjects).toHaveLength(2);

    act(() => result.current.setSearchTerm("pelotas"));
    expect(result.current.filteredProjects).toHaveLength(1);
    expect(result.current.hasActiveFilter).toBe(true);

    act(() => result.current.clearFilters());
    expect(result.current.filteredProjects).toHaveLength(2);
    expect(result.current.hasActiveFilter).toBe(false);
  });
});
