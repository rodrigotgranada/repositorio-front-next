import { render } from "@testing-library/react";
import { useThemeStore } from "@/shared/stores/useThemeStore";
import { ThemeInitializer } from "./ThemeInitializer";

describe("ThemeInitializer", () => {
  it("applies stored dark class to document root without rendering visible markup", () => {
    useThemeStore.getState().setTheme("dark");
    document.documentElement.classList.remove("dark");

    const { container } = render(<ThemeInitializer />);
    expect(container.firstChild).toBeNull();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
