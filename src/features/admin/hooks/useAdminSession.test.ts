import { act, renderHook, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import { api } from "@/shared/services/api";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { useAdminSession } from "./useAdminSession";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/shared/services/api", () => ({
  api: { get: jest.fn() },
  registerUnauthorizedHandler: jest.fn(),
}));

describe("useAdminSession", () => {
  const replace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().clearSession();
    (useRouter as jest.Mock).mockReturnValue({ replace });
  });

  it("redirects to /autenticacao when no token exists", () => {
    renderHook(() => useAdminSession());
    expect(replace).toHaveBeenCalledWith("/autenticacao");
  });

  it("verifies /admin/me and exposes logout action", async () => {
    useAuthStore
      .getState()
      .setSession("valid-jwt", { id: "1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" });
    (api.get as jest.Mock).mockResolvedValueOnce({ data: { role: "ADMIN" } });

    const { result } = renderHook(() => useAdminSession());

    await waitFor(() => expect(result.current.isReady).toBe(true));

    act(() => result.current.logout());
    expect(useAuthStore.getState().accessToken).toBeNull();
    expect(replace).toHaveBeenCalledWith("/autenticacao");
  });
});
