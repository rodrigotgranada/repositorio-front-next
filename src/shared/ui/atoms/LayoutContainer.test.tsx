import { render, screen } from "@testing-library/react";
import { LayoutContainer } from "./LayoutContainer";

describe("LayoutContainer", () => {
  it("renders semantic landmark tag and children", () => {
    render(
      <LayoutContainer as="section" layout="card" padding="md" ariaLabel="Secao Teste">
        <span>Conteudo Interno</span>
      </LayoutContainer>
    );

    const section = screen.getByLabelText("Secao Teste");
    expect(section.tagName).toBe("SECTION");
    expect(screen.getByText("Conteudo Interno")).toBeInTheDocument();
  });
});
