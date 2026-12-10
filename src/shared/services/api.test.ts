import type { AxiosAdapter, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { api, generateCorrelationId, registerUnauthorizedHandler } from "./api";

describe("api service", () => {
  const originalAdapter = api.defaults.adapter;

  afterEach(() => {
    api.defaults.adapter = originalAdapter;
    registerUnauthorizedHandler(null);
    useAuthStore.getState().clearSession();
  });

  it("generates a non-empty correlation id", () => {
    expect(generateCorrelationId().length).toBeGreaterThan(5);
  });

  it("injects x-correlation-id and Authorization header when authenticated", async () => {
    useAuthStore.getState().setSession("token-123", {
      id: "1",
      email: "a@b.com",
      name: "Admin",
      role: "ADMIN",
    });

    let capturedConfig: InternalAxiosRequestConfig | undefined;
    const mockAdapter: AxiosAdapter = async (config) => {
      capturedConfig = config;
      return {
        data: { ok: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      };
    };
    api.defaults.adapter = mockAdapter;

    await api.get("/admin/me");

    expect(capturedConfig?.headers.get("x-correlation-id")).toBeTruthy();
    expect(capturedConfig?.headers.get("Authorization")).toBe("Bearer token-123");
  });

  it("clears auth session and triggers handler on 401 responses for protected routes", async () => {
    const onUnauthorized = jest.fn();
    registerUnauthorizedHandler(onUnauthorized);
    useAuthStore.getState().setSession("expired-token", {
      id: "1",
      email: "a@b.com",
      name: "Admin",
      role: "ADMIN",
    });

    const mockAdapter: AxiosAdapter = async (config) => {
      throw {
        isAxiosError: true,
        config,
        response: { status: 401, data: {} },
      };
    };
    api.defaults.adapter = mockAdapter;

    await expect(api.get("/admin/projects")).rejects.toBeDefined();
    expect(useAuthStore.getState().accessToken).toBeNull();
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
