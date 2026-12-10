import { renderHook, act } from "@testing-library/react";
import { useThemeStore } from "@/shared/stores/useThemeStore";
import { useTheme } from "./useTheme";

describe("useTheme", () => {
  beforeEach(() => {
    useThemeStore.getState().setTheme("dark");
    document.documentElement.classList.remove("dark");
  });

  it("syncs dark class on documentElement and toggles theme", () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.isDark).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.isDark).toBe(false);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
