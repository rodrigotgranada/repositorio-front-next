import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_SIDEBAR_CONSTANTS } from "./AdminSidebar.constants";
import { AdminSidebar } from "./AdminSidebar";

describe("AdminSidebar", () => {
  it("renders admin navigation, user name and logout button", async () => {
    const user = userEvent.setup();
    const onLogout = jest.fn();

    render(<AdminSidebar currentPath="/gestao/projetos" userName="Rodrigo" onLogout={onLogout} />);

    expect(screen.getByText("Rodrigo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projetos & Cases" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Projetos & Cases" })).toHaveAttribute(
      "href",
      "/gestao/projetos"
    );

    await user.click(screen.getByRole("button", { name: ADMIN_SIDEBAR_CONSTANTS.logoutLabel }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
