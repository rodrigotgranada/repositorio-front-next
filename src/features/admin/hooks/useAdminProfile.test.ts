import { act, renderHook, waitFor } from "@testing-library/react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type { PublicProfile } from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminProfile,
  triggerAdminRevalidation,
  updateAdminProfileBasic,
  updateAdminProfileChannels,
  updateAdminProfileMedia,
  updateAdminProfileStacks,
} from "../services/admin.service";
import { useAdminProfile } from "./useAdminProfile";

jest.mock("../services/admin.service", () => ({
  fetchAdminProfile: jest.fn(),
  updateAdminProfileBasic: jest.fn(),
  updateAdminProfileChannels: jest.fn(),
  updateAdminProfileMedia: jest.fn(),
  updateAdminProfileStacks: jest.fn(),
  triggerAdminRevalidation: jest.fn(),
}));

jest.mock("@/shared/services/media-upload.service", () => ({
  uploadMediaFile: jest.fn(),
}));

function buildMockProfile(overrides: Partial<PublicProfile> = {}): PublicProfile {
  return {
    id: "profile-1",
    fullName: "Rodrigo Granada",
    headline: "Engenheiro Java",
    pitch: "Pitch",
    bio: "Bio",
    location: "Pelotas",
    availabilityStatus: "OPEN_TO_WORK",
    contactEmail: "rtgranada@gmail.com",
    githubUrl: null,
    linkedinUrl: null,
    whatsappUrl: null,
    instagramUrl: null,
    twitterUrl: null,
    avatarUrl: null,
    resumePdfUrl: null,
    stacks: [],
    socialLinks: [],
    updatedAt: "2026-12-11T10:00:00Z",
    ...overrides,
  };
}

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
    (triggerAdminRevalidation as jest.Mock).mockResolvedValue(true);
  });

  it("saves channels independently without sending basic, media or stacks", async () => {
    (updateAdminProfileChannels as jest.Mock).mockResolvedValueOnce(
      buildMockProfile({
        contactEmail: "rodrigotgranada@gmail.com",
        socialLinks: [
          {
            network: "GITHUB",
            label: "GitHub",
            handle: "rodrigotgranada",
            url: "https://github.com/rodrigotgranada",
            displayOrder: 0,
          },
        ],
      })
    );

    const { result } = renderHook(() => useAdminProfile());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => {
      result.current.updateField("contactEmail", "rodrigotgranada@gmail.com");
      result.current.addSocialLink();
      result.current.updateSocialLink(0, "network", "GITHUB");
      result.current.updateSocialLink(0, "handle", "rodrigotgranada");
    });

    await act(async () => {
      await result.current.saveChannels();
    });

    expect(updateAdminProfileChannels).toHaveBeenCalledWith({
      contactEmail: "rodrigotgranada@gmail.com",
      socialLinks: [{ network: "GITHUB", handle: "rodrigotgranada", displayOrder: 0 }],
    });
    expect(updateAdminProfileBasic).not.toHaveBeenCalled();
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.saveChannelsSuccess);
  });

  it("saves basic info, media after upload, and stacks via dedicated section actions", async () => {
    (uploadMediaFile as jest.Mock).mockResolvedValue({
      url: "https://storage.googleapis.com/portfolio/cv.pdf",
    });
    (updateAdminProfileBasic as jest.Mock).mockResolvedValueOnce(buildMockProfile());
    (updateAdminProfileMedia as jest.Mock).mockResolvedValueOnce(
      buildMockProfile({
        avatarUrl: "https://storage.googleapis.com/portfolio/cv.pdf",
        resumePdfUrl: "https://storage.googleapis.com/portfolio/cv.pdf",
      })
    );
    (updateAdminProfileStacks as jest.Mock).mockResolvedValueOnce(
      buildMockProfile({
        stacks: [{ category: "Backend", name: "Quarkus 3", displayOrder: 0 }],
      })
    );

    const { result } = renderHook(() => useAdminProfile());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    await act(async () => {
      result.current.openAvatarEditor(new File(["raw"], "avatar.jpg", { type: "image/jpeg" }));
    });
    await act(async () => {
      await result.current.confirmAvatarUpload(
        new File(["cropped"], "avatar.png", { type: "image/png" })
      );
    });
    await act(async () => {
      await result.current.uploadResumePdf(
        new File(["pdf"], "cv.pdf", { type: "application/pdf" })
      );
    });

    act(() => {
      result.current.updateField("fullName", "Rodrigo Granada");
      result.current.updateField("headline", "Engenheiro Java");
      result.current.updateField("pitch", "Pitch");
      result.current.updateField("bio", "Bio");
      result.current.stackTabs.setNewCategoryName("Backend");
    });
    act(() => {
      result.current.stackTabs.createCategory();
    });
    act(() => {
      result.current.stackTabs.setNewTechName("Quarkus 3");
    });
    act(() => {
      result.current.stackTabs.addTechsToActiveCategory();
    });

    await act(async () => {
      await result.current.saveBasicInfo();
      await result.current.saveMedia();
      await result.current.saveStacks();
    });

    expect(updateAdminProfileBasic).toHaveBeenCalledWith(
      expect.objectContaining({ fullName: "Rodrigo Granada" })
    );
    expect(updateAdminProfileMedia).toHaveBeenCalledWith(
      expect.objectContaining({ resumePdfUrl: "https://storage.googleapis.com/portfolio/cv.pdf" })
    );
    expect(updateAdminProfileStacks).toHaveBeenCalledWith({
      stacks: [{ category: "Backend", name: "Quarkus 3", displayOrder: 0 }],
    });
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.saveStacksSuccess);
  });
});
