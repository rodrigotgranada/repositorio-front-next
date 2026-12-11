import { render, screen } from "@testing-library/react";
import type { PublicExperience } from "@/shared/types";
import { EXPERIENCE_TIMELINE_CONSTANTS } from "./ExperienceTimeline.constants";
import { ExperienceTimeline } from "./ExperienceTimeline";

const MOCK_EXPERIENCES: PublicExperience[] = [
  {
    id: "exp-1",
    title: "Engenheiro Backend Java",
    organization: "Empresa Exemplo",
    type: "WORK",
    location: "Pelotas, RS",
    startDate: "2024-01-15T00:00:00Z",
    endDate: null,
    current: true,
    description: "Arquitetura de APIs em Java 21 e Quarkus.",
    highlights: ["Quarkus 3", "PostgreSQL"],
    displayOrder: 0,
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
];

describe("ExperienceTimeline", () => {
  it("renders experience cards with period, organization and highlights", () => {
    render(<ExperienceTimeline experiences={MOCK_EXPERIENCES} />);

    expect(screen.getByText("Engenheiro Backend Java")).toBeInTheDocument();
    expect(screen.getByText("Empresa Exemplo — Pelotas, RS")).toBeInTheDocument();
    expect(screen.getByText("Quarkus 3")).toBeInTheDocument();
    expect(screen.getByText(EXPERIENCE_TIMELINE_CONSTANTS.typeLabels.WORK)).toBeInTheDocument();
  });

  it("renders empty state when experiences list is empty", () => {
    render(<ExperienceTimeline experiences={[]} />);
    expect(screen.getByText(EXPERIENCE_TIMELINE_CONSTANTS.emptyTitle)).toBeInTheDocument();
  });
});
