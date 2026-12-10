import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useThemeStore } from "@/shared/stores/useThemeStore";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    useThemeStore.getState().setTheme("dark");
  });

  it("toggles between light and dark theme on click", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: "Ativar modo claro" });
    await user.click(button);

    expect(useThemeStore.getState().theme).toBe("light");
    expect(screen.getByRole("button", { name: "Ativar modo escuro" })).toBeInTheDocument();
  });
});
