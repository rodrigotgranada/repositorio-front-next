import { render, screen } from "@testing-library/react";
import { TECH_STACK_CONSTANTS } from "./TechStackSection.constants";
import { TechStackSection } from "./TechStackSection";

describe("TechStackSection", () => {
  it("groups technology stacks by category respecting displayOrder", () => {
    render(
      <TechStackSection
        stacks={[
          { category: "Frontend", name: "Next.js", displayOrder: 2 },
          { category: "Backend", name: "Java 21", displayOrder: 0 },
          { category: "Backend", name: "Quarkus 3", displayOrder: 1 },
        ]}
      />
    );

    expect(screen.getByRole("heading", { name: "Backend" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Frontend" })).toBeInTheDocument();
    expect(screen.getByText("Java 21")).toBeInTheDocument();
    expect(screen.getByText("Quarkus 3")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
  });

  it("renders empty state when stacks are empty", () => {
    render(<TechStackSection stacks={[]} />);
    expect(screen.getByText(TECH_STACK_CONSTANTS.emptyTitle)).toBeInTheDocument();
  });
});
