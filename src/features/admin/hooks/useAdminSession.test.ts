import { act, renderHook, waitFor } from "@testing-library/react";
import { AxiosError, type AxiosResponse } from "axios";
import { useRouter } from "next/navigation";
import { api } from "@/shared/services/api";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { useAdminSession } from "./useAdminSession";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/shared/services/api", () => ({
  api: { get: jest.fn(), post: jest.fn() },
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

  it("silently refreshes session token and exposes logout action", async () => {
    const user = { id: "1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" };
    useAuthStore.getState().setSession("initial-jwt", user);
    (api.post as jest.Mock).mockResolvedValue({
      data: { accessToken: "refreshed-jwt", user },
    });

    const { result } = renderHook(() => useAdminSession());

    await waitFor(() => expect(result.current.isReady).toBe(true));
    expect(api.post).toHaveBeenCalledWith("/admin/account/refresh");
    expect(useAuthStore.getState().accessToken).toBe("refreshed-jwt");

    act(() => result.current.logout());
    expect(useAuthStore.getState().accessToken).toBeNull();
    expect(replace).toHaveBeenCalledWith("/autenticacao");
  });

  it("keeps session alive on transient network timeout and logs out only on 401/403", async () => {
    const user = { id: "1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" };
    useAuthStore.getState().setSession("valid-jwt", user);
    (api.post as jest.Mock).mockRejectedValueOnce(new Error("timeout of 45000ms exceeded"));

    const { result, unmount } = renderHook(() => useAdminSession());
    await waitFor(() => expect(result.current.isReady).toBe(true));
    expect(replace).not.toHaveBeenCalled();
    unmount();

    const unauthorizedError = new AxiosError(
      "Unauthorized",
      "ERR_BAD_REQUEST",
      undefined,
      undefined,
      { status: 401 } as AxiosResponse
    );
    (api.post as jest.Mock).mockRejectedValueOnce(unauthorizedError);
    renderHook(() => useAdminSession());
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/autenticacao"));
  });
});
