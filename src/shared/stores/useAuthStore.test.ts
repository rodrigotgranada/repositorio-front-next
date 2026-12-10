import { useAuthStore } from "./useAuthStore";

describe("useAuthStore", () => {
  beforeEach(() => {
    useAuthStore.getState().clearSession();
  });

  it("stores and clears session correctly", () => {
    const user = { id: "u1", email: "admin@test.dev", name: "Admin", role: "ADMIN" };
    useAuthStore.getState().setSession("jwt-token", user);

    expect(useAuthStore.getState().accessToken).toBe("jwt-token");
    expect(useAuthStore.getState().user).toEqual(user);

    useAuthStore.getState().clearSession();
    expect(useAuthStore.getState().accessToken).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
