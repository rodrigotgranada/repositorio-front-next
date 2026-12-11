import { api } from "@/shared/services/api";
import {
  fetchAuthenticatedAdmin,
  loginWithGoogleToken,
  loginWithPassword,
} from "./auth.service";

jest.mock("@/shared/services/api", () => ({
  api: {
    post: jest.fn(),
    get: jest.fn(),
  },
}));

describe("auth.service", () => {
  const mockedPost = api.post as jest.Mock;
  const mockedGet = api.get as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls /auth/login and /auth/google and /admin/me", async () => {
    const loginData = {
      accessToken: "jwt-token",
      tokenType: "Bearer",
      expiresAt: "2026-01-01T00:00:00Z",
      expiresInSeconds: 3600,
      user: { id: "1", email: "rtgranada@gmail.com", name: "Rodrigo", role: "ADMIN" },
    };
    mockedPost.mockResolvedValue({ data: loginData });
    mockedGet.mockResolvedValue({ data: loginData.user });

    const passwordResult = await loginWithPassword({ email: "a@b.com", password: "secret" });
    expect(mockedPost).toHaveBeenCalledWith("/auth/login", { email: "a@b.com", password: "secret" });
    expect(passwordResult.accessToken).toBe("jwt-token");

    const googleResult = await loginWithGoogleToken("firebase-id-token");
    expect(mockedPost).toHaveBeenCalledWith("/auth/google", { idToken: "firebase-id-token" });
    expect(googleResult.user.email).toBe("rtgranada@gmail.com");

    const me = await fetchAuthenticatedAdmin();
    expect(mockedGet).toHaveBeenCalledWith("/admin/me");
    expect(me.role).toBe("ADMIN");
  });
});
