import { act, renderHook } from "@testing-library/react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { AUTH_CONSTANTS } from "../constants/auth.constants";
import { loginWithGoogleToken, loginWithPassword } from "../services/auth.service";
import {
  isFirebaseGoogleConfigured,
  signInWithGooglePopup,
} from "../services/firebase-client.service";
import { useAuthLogin } from "./useAuthLogin";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("../services/auth.service", () => ({
  loginWithPassword: jest.fn(),
  loginWithGoogleToken: jest.fn(),
}));

jest.mock("../services/firebase-client.service", () => ({
  isFirebaseGoogleConfigured: jest.fn(() => true),
  signInWithGooglePopup: jest.fn(),
}));

describe("useAuthLogin", () => {
  const push = jest.fn();
  const replace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().clearSession();
    (useRouter as jest.Mock).mockReturnValue({ push, replace });
    (isFirebaseGoogleConfigured as jest.Mock).mockReturnValue(true);
  });

  it("authenticates via Google Sign-In and redirects to /gestao", async () => {
    (signInWithGooglePopup as jest.Mock).mockResolvedValueOnce("fb-token");
    (loginWithGoogleToken as jest.Mock).mockResolvedValueOnce({
      accessToken: "api-jwt",
      tokenType: "Bearer",
      expiresAt: "2026-01-01T00:00:00Z",
      expiresInSeconds: 3600,
      user: { id: "u1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" },
    });

    const { result } = renderHook(() => useAuthLogin());

    await act(async () => {
      await result.current.handleGoogleLogin();
    });

    expect(useAuthStore.getState().accessToken).toBe("api-jwt");
    expect(push).toHaveBeenCalledWith("/gestao");
  });

  it("sets error message when Google Sign-In returns 403", async () => {
    (signInWithGooglePopup as jest.Mock).mockResolvedValueOnce("fb-token");
    (loginWithGoogleToken as jest.Mock).mockRejectedValueOnce({
      isAxiosError: true,
      response: { status: 403 },
    });

    const { result } = renderHook(() => useAuthLogin());

    await act(async () => {
      await result.current.handleGoogleLogin();
    });

    expect(result.current.errorMessage).toBe(AUTH_CONSTANTS.errors.googleForbidden);
    expect(loginWithPassword).not.toHaveBeenCalled();
  });
});
