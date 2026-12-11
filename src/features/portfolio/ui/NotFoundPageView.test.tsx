import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG } from "@/shared/types";
import { NOT_FOUND_FEATURE_CONSTANTS } from "../constants/not-found.constants";
import { NotFoundPageView } from "./NotFoundPageView";

describe("NotFoundPageView", () => {
  it("renders custom 404 heading, home CTA and enabled shortcuts", () => {
    render(<NotFoundPageView siteConfig={DEFAULT_SITE_CONFIG} />);

    expect(screen.getByText(NOT_FOUND_FEATURE_CONSTANTS.badge)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: NOT_FOUND_FEATURE_CONSTANTS.title })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: NOT_FOUND_FEATURE_CONSTANTS.backHomeLabel })
    ).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Explorar Projetos" })).toHaveAttribute(
      "href",
      "/projetos"
    );
  });

  it("hides disabled module shortcuts on 404 page", () => {
    render(
      <NotFoundPageView
        siteConfig={{
          projectsEnabled: false,
          aboutEnabled: true,
          experiencesEnabled: false,
          contactEnabled: false,
          adminLinkEnabled: false,
        }}
      />
    );

    expect(screen.getByRole("link", { name: "Sobre & Trajetoria" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Explorar Projetos" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Entrar em Contato" })).not.toBeInTheDocument();
  });
});
