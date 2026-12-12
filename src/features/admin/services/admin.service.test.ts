import { api } from "@/shared/services/api";
import {
  deleteAdminExperience,
  deleteAdminMessage,
  deleteAdminProject,
  fetchAdminExperiences,
  fetchAdminMessages,
  fetchAdminProfile,
  fetchAdminProjects,
  fetchAdminSettings,
  markAdminMessageRead,
  reorderAdminProjects,
  testAdminEmailDelivery,
  triggerAdminRevalidation,
  updateAdminAccountPassword,
  updateAdminProfileBasic,
  updateAdminProfileChannels,
  updateAdminProfileMedia,
  updateAdminProfileStacks,
  updateAdminSettings,
} from "./admin.service";

jest.mock("@/shared/services/api", () => ({
  api: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

describe("admin.service", () => {
  const mockedGet = api.get as jest.Mock;
  const mockedPut = api.put as jest.Mock;
  const mockedPatch = api.patch as jest.Mock;
  const mockedDelete = api.delete as jest.Mock;
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("calls settings, projects, profile, experiences and contacts admin endpoints", async () => {
    mockedGet.mockResolvedValue({ data: {} });
    mockedPut.mockResolvedValue({ data: {} });
    mockedPatch.mockResolvedValue({ data: {} });
    mockedDelete.mockResolvedValue({});

    await fetchAdminSettings();
    await updateAdminSettings({
      emailEnabled: true,
      emailFrom: "Portfolio <noreply@dev.com>",
      emailTo: "rtgranada@gmail.com",
      storageProvider: "local",
      firebaseBucket: null,
      firebaseFolder: "portfolio",
      storagePublicBaseUrl: "/public/media",
      projectsEnabled: true,
      aboutEnabled: true,
      experiencesEnabled: true,
      contactEnabled: true,
      adminLinkEnabled: true,
    });
    await fetchAdminProjects();
    await reorderAdminProjects(["p-2", "p-1"]);
    await deleteAdminProject("p-1");
    await fetchAdminProfile();
    await updateAdminProfileBasic({
      fullName: "Rodrigo",
      headline: "Dev",
      pitch: "Pitch",
      bio: "Bio",
      location: "RS",
      availabilityStatus: "OPEN_TO_WORK",
    });
    await updateAdminProfileChannels({
      contactEmail: "rtgranada@gmail.com",
      socialLinks: [{ network: "GITHUB", handle: "rodrigotgranada", displayOrder: 0 }],
    });
    await updateAdminProfileMedia({ avatarUrl: "/public/media/a.png", resumePdfUrl: null });
    await updateAdminProfileStacks({ stacks: [] });
    await fetchAdminExperiences();
    await deleteAdminExperience("e-1");
    await fetchAdminMessages(0, 10);
    await markAdminMessageRead("m-1");
    await deleteAdminMessage("m-1");
    await updateAdminAccountPassword("NovaSenha@2026");

    expect(mockedGet).toHaveBeenCalledWith("/admin/settings");
    expect(mockedPut).toHaveBeenCalledWith("/admin/settings", expect.any(Object));
    expect(mockedGet).toHaveBeenCalledWith("/admin/projects");
    expect(mockedPut).toHaveBeenCalledWith("/admin/projects/reorder", {
      orderedIds: ["p-2", "p-1"],
    });
    expect(mockedDelete).toHaveBeenCalledWith("/admin/projects/p-1");
    expect(mockedGet).toHaveBeenCalledWith("/admin/profile");
    expect(mockedPatch).toHaveBeenCalledWith("/admin/profile/basic", expect.any(Object));
    expect(mockedPatch).toHaveBeenCalledWith("/admin/profile/channels", expect.any(Object));
    expect(mockedPatch).toHaveBeenCalledWith("/admin/profile/media", expect.any(Object));
    expect(mockedPatch).toHaveBeenCalledWith("/admin/profile/stacks", expect.any(Object));
    expect(mockedGet).toHaveBeenCalledWith("/admin/experiences");
    expect(mockedDelete).toHaveBeenCalledWith("/admin/experiences/e-1");
    expect(mockedGet).toHaveBeenCalledWith("/admin/contacts", { params: { page: 0, size: 10 } });
    expect(mockedPatch).toHaveBeenCalledWith("/admin/contacts/m-1/read");
    expect(mockedDelete).toHaveBeenCalledWith("/admin/contacts/m-1");
    expect(mockedPut).toHaveBeenCalledWith("/admin/account/password", {
      newPassword: "NovaSenha@2026",
    });
  });

  it("triggers authenticated ISR revalidation", async () => {
    const mockedPost = api.post as jest.Mock;
    mockedPost.mockResolvedValueOnce({ data: { status: "SENT", detail: "ok" } });
    await testAdminEmailDelivery();
    expect(mockedPost).toHaveBeenCalledWith("/admin/settings/test-email");

    global.fetch = jest.fn().mockResolvedValueOnce({ ok: true } as Response);
    expect(await triggerAdminRevalidation(null)).toBe(false);
    expect(await triggerAdminRevalidation("jwt-1")).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith("/api/admin/revalidate", {
      method: "POST",
      headers: { Authorization: "Bearer jwt-1" },
    });
  });
});
