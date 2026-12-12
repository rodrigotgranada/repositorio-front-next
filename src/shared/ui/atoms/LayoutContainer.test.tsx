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

  it("applies compact-row and divider layout tokens", () => {
    render(
      <LayoutContainer layout="divider" ariaLabel="Separador">
        <LayoutContainer layout="compact-row" ariaLabel="Linha Compacta">
          <span>Item</span>
        </LayoutContainer>
      </LayoutContainer>
    );

    expect(screen.getByLabelText("Separador").className).toContain("border-t");
    expect(screen.getByLabelText("Linha Compacta").className).toContain("rounded-xl");
  });

  it("applies inline-add, tab-tray and floating-toast layout tokens", () => {
    render(
      <>
        <LayoutContainer layout="inline-add" ariaLabel="Adicao Inline">
          <span>Campo</span>
        </LayoutContainer>
        <LayoutContainer layout="tab-tray" ariaLabel="Barra de Abas">
          <span>Aba</span>
        </LayoutContainer>
        <LayoutContainer layout="floating-toast" ariaLabel="Toast Flutuante">
          <span>Aviso</span>
        </LayoutContainer>
      </>
    );
    expect(screen.getByLabelText("Adicao Inline").className).toContain("grid-cols-1");
    expect(screen.getByLabelText("Barra de Abas").className).toContain("rounded-xl");
    expect(screen.getByLabelText("Toast Flutuante").className).toContain("fixed");
  });
});
