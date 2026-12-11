import { render, screen } from "@testing-library/react";
import { DEFAULT_SITE_CONFIG } from "@/shared/types";
import { PORTFOLIO_CONSTANTS } from "../constants/portfolio.constants";
import { PortfolioHomePage } from "./PortfolioHomePage";

describe("PortfolioHomePage", () => {
  it("renders all public sections when modules are enabled", () => {
    render(
      <PortfolioHomePage
        profile={null}
        projects={[]}
        experiences={[]}
        siteConfig={DEFAULT_SITE_CONFIG}
      />
    );

    expect(screen.getByText(PORTFOLIO_CONSTANTS.featuredTitle)).toBeInTheDocument();
    expect(screen.getByText(PORTFOLIO_CONSTANTS.contactCtaTitle)).toBeInTheDocument();
  });

  it("hides disabled sections respecting module flags", () => {
    render(
      <PortfolioHomePage
        profile={null}
        projects={[]}
        experiences={[]}
        siteConfig={{
          projectsEnabled: false,
          aboutEnabled: false,
          experiencesEnabled: false,
          contactEnabled: false,
          adminLinkEnabled: false,
        }}
      />
    );

    expect(screen.queryByText(PORTFOLIO_CONSTANTS.featuredTitle)).not.toBeInTheDocument();
    expect(screen.queryByText(PORTFOLIO_CONSTANTS.contactCtaTitle)).not.toBeInTheDocument();
    expect(screen.queryByText("Experiencias & Formacao")).not.toBeInTheDocument();
  });
});
