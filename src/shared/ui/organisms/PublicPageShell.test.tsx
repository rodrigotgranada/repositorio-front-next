import { render, screen } from "@testing-library/react";
import { PublicPageShell } from "./PublicPageShell";

describe("PublicPageShell", () => {
  it("renders header, main content and footer landmarks respecting siteConfig", () => {
    render(
      <PublicPageShell
        currentPath="/sobre"
        siteConfig={{
          projectsEnabled: false,
          aboutEnabled: true,
          experiencesEnabled: true,
          contactEnabled: false,
          adminLinkEnabled: true,
        }}
      >
        <span>Conteudo da Pagina</span>
      </PublicPageShell>
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("Conteudo da Pagina")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Projetos" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sobre" })).toBeInTheDocument();
  });
});
