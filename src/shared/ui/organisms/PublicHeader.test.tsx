import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PUBLIC_HEADER_CONSTANTS } from "./PublicHeader.constants";
import { PublicHeader } from "./PublicHeader";

describe("PublicHeader", () => {
  it("renders brand, navigation links and toggles mobile menu", async () => {
    const user = userEvent.setup();
    render(<PublicHeader currentPath="/projetos" />);

    expect(screen.getByRole("link", { name: PUBLIC_HEADER_CONSTANTS.brandTitle })).toBeInTheDocument();
    const projectsLink = screen.getByRole("link", { name: "Projetos" });
    expect(projectsLink).toHaveAttribute("aria-current", "page");

    expect(screen.queryByLabelText("Menu mobile")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: PUBLIC_HEADER_CONSTANTS.openMenuLabel }));
    expect(screen.getByLabelText("Menu mobile")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: PUBLIC_HEADER_CONSTANTS.closeMenuLabel }));
    expect(screen.queryByLabelText("Menu mobile")).not.toBeInTheDocument();
  });

  it("hides disabled modules from desktop and mobile navigation", async () => {
    const user = userEvent.setup();
    render(
      <PublicHeader
        currentPath="/"
        siteConfig={{
          projectsEnabled: false,
          aboutEnabled: true,
          experiencesEnabled: false,
          contactEnabled: false,
          adminLinkEnabled: false,
        }}
      />
    );

    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sobre" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Projetos" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Contato" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PUBLIC_HEADER_CONSTANTS.adminLabel })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: PUBLIC_HEADER_CONSTANTS.openMenuLabel }));
    expect(screen.queryByRole("link", { name: "Projetos" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Contato" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PUBLIC_HEADER_CONSTANTS.adminLabel })).not.toBeInTheDocument();
  });
});
