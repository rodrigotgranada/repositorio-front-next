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
        profile={{
          id: "p1",
          fullName: "Rodrigo",
          headline: "Dev",
          pitch: "Pitch",
          bio: "Bio",
          location: "RS",
          availabilityStatus: "OPEN_TO_WORK",
          contactEmail: "rodrigotgranada@gmail.com",
          githubUrl: "https://github.com/rodrigotgranada",
          linkedinUrl: null,
          whatsappUrl: null,
          instagramUrl: null,
          twitterUrl: null,
          avatarUrl: null,
          resumePdfUrl: null,
          stacks: [],
          updatedAt: "2026-01-01T00:00:00Z",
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
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/rodrigotgranada"
    );
  });
});
