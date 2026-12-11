import { act, renderHook, waitFor } from "@testing-library/react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import {
  createAdminExperience,
  fetchAdminExperiences,
  triggerAdminRevalidation,
} from "../services/admin.service";
import { useAdminExperiences } from "./useAdminExperiences";

jest.mock("../services/admin.service", () => ({
  fetchAdminExperiences: jest.fn(),
  createAdminExperience: jest.fn(),
  updateAdminExperience: jest.fn(),
  deleteAdminExperience: jest.fn(),
  triggerAdminRevalidation: jest.fn(),
}));

describe("useAdminExperiences", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().setSession("jwt-admin", {
      id: "1",
      email: "rtgranada@gmail.com",
      name: "Rodrigo",
      role: "ADMIN",
    });
    (fetchAdminExperiences as jest.Mock).mockResolvedValue([]);
  });

  it("converts date inputs to UTC instants and clears endDate when current is toggled", async () => {
    (createAdminExperience as jest.Mock).mockResolvedValueOnce({ id: "e-new" });
    (triggerAdminRevalidation as jest.Mock).mockResolvedValueOnce(true);

    const { result } = renderHook(() => useAdminExperiences());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => {
      result.current.openCreate();
      result.current.updateField("title", "Arquiteto Java");
      result.current.updateField("organization", "Empresa");
      result.current.updateField("startDate", "2024-02-01");
      result.current.updateField("endDate", "2025-01-01");
      result.current.updateField("current", true);
      result.current.updateField("description", "Desenvolvimento Quarkus");
    });

    await act(async () => {
      await result.current.saveExperience();
    });

    expect(createAdminExperience).toHaveBeenCalledWith(
      expect.objectContaining({
        startDate: "2024-02-01T00:00:00Z",
        endDate: null,
        current: true,
      })
    );
    expect(result.current.isDrawerOpen).toBe(false);
  });
});
