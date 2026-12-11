import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { DEFAULT_SITE_CONFIG } from "@/shared/types";
import { AUTH_CONSTANTS } from "../constants/auth.constants";
import { loginWithGoogleToken, loginWithPassword } from "../services/auth.service";
import {
  isFirebaseGoogleConfigured,
  signInWithGooglePopup,
} from "../services/firebase-client.service";
import { LoginPageView } from "./LoginPageView";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(() => "/autenticacao"),
}));

jest.mock("../services/auth.service", () => ({
  loginWithPassword: jest.fn(),
  loginWithGoogleToken: jest.fn(),
}));

jest.mock("../services/firebase-client.service", () => ({
  isFirebaseGoogleConfigured: jest.fn(() => true),
  signInWithGooglePopup: jest.fn(),
}));

describe("LoginPageView", () => {
  const push = jest.fn();
  const replace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().clearSession();
    (useRouter as jest.Mock).mockReturnValue({ push, replace });
    (isFirebaseGoogleConfigured as jest.Mock).mockReturnValue(true);
  });

  it("triggers Google login flow when clicking Entrar com Google", async () => {
    const user = userEvent.setup();
    (signInWithGooglePopup as jest.Mock).mockResolvedValueOnce("fb-token");
    (loginWithGoogleToken as jest.Mock).mockResolvedValueOnce({
      accessToken: "jwt-1",
      tokenType: "Bearer",
      expiresAt: "2026-01-01T00:00:00Z",
      expiresInSeconds: 3600,
      user: { id: "1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" },
    });

    render(<LoginPageView siteConfig={DEFAULT_SITE_CONFIG} />);

    await user.click(screen.getByRole("button", { name: AUTH_CONSTANTS.googleButtonLabel }));

    await waitFor(() => {
      expect(loginWithGoogleToken).toHaveBeenCalledWith("fb-token");
      expect(push).toHaveBeenCalledWith("/gestao");
    });
  });

  it("submits email and password form when filled correctly", async () => {
    const user = userEvent.setup();
    (loginWithPassword as jest.Mock).mockResolvedValueOnce({
      accessToken: "jwt-2",
      tokenType: "Bearer",
      expiresAt: "2026-01-01T00:00:00Z",
      expiresInSeconds: 3600,
      user: { id: "1", email: "admin@portfolio.dev", name: "Admin", role: "ADMIN" },
    });

    render(<LoginPageView siteConfig={DEFAULT_SITE_CONFIG} />);

    await user.type(screen.getByLabelText(/E-mail administrativo/), "admin@portfolio.dev");
    await user.type(screen.getByLabelText(/Senha/), "Admin@123456");
    await user.click(screen.getByRole("button", { name: AUTH_CONSTANTS.submitLabel }));

    await waitFor(() => {
      expect(loginWithPassword).toHaveBeenCalledWith({
        email: "admin@portfolio.dev",
        password: "Admin@123456",
      });
      expect(push).toHaveBeenCalledWith("/gestao");
    });
  });
});
