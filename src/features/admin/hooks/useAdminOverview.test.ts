import { act, renderHook, waitFor } from "@testing-library/react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminExperiences,
  fetchAdminMessages,
  fetchAdminProjects,
  fetchAdminSettings,
  testAdminEmailDelivery,
  triggerAdminRevalidation,
  updateAdminSettings,
} from "../services/admin.service";
import { useAdminOverview } from "./useAdminOverview";

jest.mock("../services/admin.service", () => ({
  fetchAdminSettings: jest.fn(),
  fetchAdminProjects: jest.fn(),
  fetchAdminExperiences: jest.fn(),
  fetchAdminMessages: jest.fn(),
  updateAdminSettings: jest.fn(),
  triggerAdminRevalidation: jest.fn(),
  testAdminEmailDelivery: jest.fn(),
}));

const MOCK_SETTINGS = {
  id: "s-1",
  emailEnabled: true,
  emailFrom: "Portfolio <noreply@dev.com>",
  emailTo: "rtgranada@gmail.com",
  storageProvider: "local" as const,
  firebaseBucket: null,
  firebaseFolder: "portfolio",
  storagePublicBaseUrl: "/public/media",
  projectsEnabled: true,
  aboutEnabled: true,
  experiencesEnabled: true,
  contactEnabled: true,
  adminLinkEnabled: true,
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("useAdminOverview", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().setSession("jwt-admin", {
      id: "1",
      email: "rtgranada@gmail.com",
      name: "Rodrigo",
      role: "ADMIN",
    });
    (fetchAdminSettings as jest.Mock).mockResolvedValue(MOCK_SETTINGS);
    (fetchAdminProjects as jest.Mock).mockResolvedValue([{}, {}]);
    (fetchAdminExperiences as jest.Mock).mockResolvedValue([{}]);
    (fetchAdminMessages as jest.Mock).mockResolvedValue({ totalElements: 5, items: [] });
  });

  it("loads metrics and saves updated module flags with ISR revalidation", async () => {
    (updateAdminSettings as jest.Mock).mockResolvedValueOnce({
      ...MOCK_SETTINGS,
      adminLinkEnabled: false,
    });
    (triggerAdminRevalidation as jest.Mock).mockResolvedValueOnce(true);

    const { result } = renderHook(() => useAdminOverview());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.isOperationalEditable).toBe(false);
    act(() => result.current.toggleOperationalEdit(true));
    expect(result.current.isOperationalEditable).toBe(true);
    expect(result.current.metrics).toEqual({
      projectsCount: 2,
      experiencesCount: 1,
      messagesCount: 5,
    });

    act(() => result.current.toggleFlag("adminLinkEnabled", false));

    await act(async () => {
      await result.current.saveSettings();
    });

    expect(updateAdminSettings).toHaveBeenCalledWith(
      expect.objectContaining({ adminLinkEnabled: false })
    );
    expect(triggerAdminRevalidation).toHaveBeenCalledWith("jwt-admin");
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.overview.saveSettingsSuccess);

    (testAdminEmailDelivery as jest.Mock).mockResolvedValueOnce({
      status: "SENT",
      detail: "Email delivered",
    });
    await act(async () => {
      await result.current.testEmailDelivery();
    });
    expect(result.current.feedback).toEqual({ type: "success", message: "Email delivered" });
  });
});
