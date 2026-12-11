import { act, renderHook, waitFor } from "@testing-library/react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminProfile,
  triggerAdminRevalidation,
  upsertAdminProfile,
} from "../services/admin.service";
import { useAdminProfile } from "./useAdminProfile";

jest.mock("../services/admin.service", () => ({
  fetchAdminProfile: jest.fn(),
  upsertAdminProfile: jest.fn(),
  triggerAdminRevalidation: jest.fn(),
}));

jest.mock("@/shared/services/media-upload.service", () => ({
  uploadMediaFile: jest.fn(),
}));

describe("useAdminProfile", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().setSession("jwt-admin", {
      id: "1",
      email: "rtgranada@gmail.com",
      name: "Rodrigo",
      role: "ADMIN",
    });
    (fetchAdminProfile as jest.Mock).mockResolvedValue(null);
  });

  it("uploads avatar and resume PDF before saving profile", async () => {
    (uploadMediaFile as jest.Mock).mockResolvedValue({
      url: "https://storage.googleapis.com/portfolio/cv.pdf",
    });
    (upsertAdminProfile as jest.Mock).mockResolvedValueOnce({});
    (triggerAdminRevalidation as jest.Mock).mockResolvedValueOnce(true);

    const { result } = renderHook(() => useAdminProfile());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    await act(async () => {
      result.current.openAvatarEditor(new File(["raw"], "avatar.jpg", { type: "image/jpeg" }));
    });
    expect(result.current.pendingAvatarFile?.name).toBe("avatar.jpg");

    await act(async () => {
      await result.current.confirmAvatarUpload(
        new File(["cropped"], "avatar.png", { type: "image/png" })
      );
    });
    expect(result.current.pendingAvatarFile).toBeNull();
    expect(result.current.form.avatarUrl).toBe(
      "https://storage.googleapis.com/portfolio/cv.pdf"
    );

    await act(async () => {
      await result.current.uploadResumePdf(
        new File(["pdf"], "cv.pdf", { type: "application/pdf" })
      );
    });
    expect(result.current.form.resumePdfUrl).toBe(
      "https://storage.googleapis.com/portfolio/cv.pdf"
    );

    act(() => {
      result.current.updateField("fullName", "Rodrigo Granada");
      result.current.updateField("headline", "Engenheiro Java");
      result.current.updateField("pitch", "Pitch");
      result.current.updateField("bio", "Bio");
      result.current.updateField("contactEmail", "rtgranada@gmail.com");
      result.current.addStack();
      result.current.updateStack(0, "category", "Backend");
      result.current.updateStack(0, "name", "Quarkus 3");
    });

    await act(async () => {
      await result.current.saveProfile();
    });

    expect(upsertAdminProfile).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: "Rodrigo Granada",
        resumePdfUrl: "https://storage.googleapis.com/portfolio/cv.pdf",
        stacks: [{ category: "Backend", name: "Quarkus 3", displayOrder: 0 }],
      })
    );
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.saveSuccess);
  });
});
