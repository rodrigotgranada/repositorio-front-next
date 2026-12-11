import { render, screen } from "@testing-library/react";
import { PublicPageShell } from "./PublicPageShell";

describe("PublicPageShell", () => {
  it("renders header, main content and footer landmarks", () => {
    render(
      <PublicPageShell currentPath="/sobre">
        <span>Conteudo da Pagina</span>
      </PublicPageShell>
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("Conteudo da Pagina")).toBeInTheDocument();
  });
});
