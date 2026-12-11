import { render, screen } from "@testing-library/react";
import { Button } from "@/shared/ui/atoms/Button";
import { SectionHeader } from "./SectionHeader";

describe("SectionHeader", () => {
  it("renders eyebrow, title, subtitle and optional action", () => {
    render(
      <SectionHeader
        eyebrow="Arquitetura"
        title="Projetos em Destaque"
        subtitle="Estudos de caso reais em Java e Next.js."
        action={<Button>Ver todos</Button>}
      />
    );

    expect(screen.getByText("Arquitetura")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projetos em Destaque" })).toBeInTheDocument();
    expect(screen.getByText("Estudos de caso reais em Java e Next.js.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ver todos" })).toBeInTheDocument();
  });
});
