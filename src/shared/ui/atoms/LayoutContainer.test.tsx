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

  it("supports screen-reader-only and aria-hidden honeypot wrapper", () => {
    render(
      <LayoutContainer visibility="sr-only" ariaHidden ariaLabel="Armadilha">
        <span>Oculto</span>
      </LayoutContainer>
    );

    const hiddenBox = screen.getByLabelText("Armadilha");
    expect(hiddenBox).toHaveAttribute("aria-hidden", "true");
    expect(hiddenBox.className).toContain("sr-only");
  });
});
