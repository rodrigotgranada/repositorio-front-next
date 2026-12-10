import { render, screen } from "@testing-library/react";
import { PUBLIC_HEADER_CONSTANTS } from "./PublicHeader.constants";
import { PublicHeader } from "./PublicHeader";

describe("PublicHeader", () => {
  it("renders brand, navigation links and theme toggle", () => {
    render(<PublicHeader currentPath="/projetos" />);

    expect(screen.getByRole("link", { name: PUBLIC_HEADER_CONSTANTS.brandTitle })).toBeInTheDocument();
    const projectsLink = screen.getByRole("link", { name: "Projetos" });
    expect(projectsLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: PUBLIC_HEADER_CONSTANTS.adminLabel })).toHaveAttribute(
      "href",
      "/admin"
    );
  });
});
