import { render, screen } from "@testing-library/react";
import { NavLink } from "./NavLink";

describe("NavLink", () => {
  it("renders link with href and active aria-current", () => {
    render(
      <NavLink href="/projetos" active>
        Projetos
      </NavLink>
    );

    const link = screen.getByRole("link", { name: "Projetos" });
    expect(link).toHaveAttribute("href", "/projetos");
    expect(link).toHaveAttribute("aria-current", "page");
  });
});
