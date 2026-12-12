import { act, renderHook, waitFor } from "@testing-library/react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import {
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjects,
  reorderAdminProjects,
  triggerAdminRevalidation,
} from "../services/admin.service";
import { useAdminProjects } from "./useAdminProjects";

jest.mock("../services/admin.service", () => ({
  fetchAdminProjects: jest.fn(),
  fetchAdminProjectById: jest.fn(),
  createAdminProject: jest.fn(),
  updateAdminProject: jest.fn(),
  deleteAdminProject: jest.fn(),
  reorderAdminProjects: jest.fn(),
  triggerAdminRevalidation: jest.fn(),
}));

jest.mock("@/shared/services/media-upload.service", () => ({
  uploadMediaFile: jest.fn(),
}));

describe("useAdminProjects", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().setSession("jwt-admin", {
      id: "1",
      email: "rtgranada@gmail.com",
      name: "Rodrigo",
      role: "ADMIN",
    });
    (fetchAdminProjects as jest.Mock).mockResolvedValue([]);
  });

  it("uploads cover via media-first flow before creating project", async () => {
    (uploadMediaFile as jest.Mock).mockResolvedValueOnce({
      url: "https://storage.googleapis.com/portfolio/cover.png",
      fileName: "cover.png",
      contentType: "image/png",
      sizeBytes: 1024,
    });
    (createAdminProject as jest.Mock).mockResolvedValueOnce({ id: "p-new" });
    (triggerAdminRevalidation as jest.Mock).mockResolvedValueOnce(true);

    const { result } = renderHook(() => useAdminProjects());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.openCreate());
    const file = new File(["png"], "cover.png", { type: "image/png" });

    act(() => result.current.openCoverEditor(file));
    expect(result.current.pendingImageEdit?.target).toBe("cover");

    await act(async () => {
      await result.current.confirmImageEdit(file);
    });
    expect(result.current.pendingImageEdit).toBeNull();
    expect(result.current.form.coverImageUrl).toBe(
      "https://storage.googleapis.com/portfolio/cover.png"
    );

    act(() => {
      result.current.updateField("title", "Portal EC Pelotas");
      result.current.updateField("summary", "Resumo");
      result.current.updateField("problemStatement", "Problema");
      result.current.updateField("architectureDecisions", "Arquitetura");
      result.current.updateField("tradeOffs", "Trade-offs");
      result.current.updateField("tagsText", "Java 21, Quarkus");
    });

    await act(async () => {
      await result.current.saveProject();
    });

    expect(createAdminProject).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Portal EC Pelotas",
        coverImageUrl: "https://storage.googleapis.com/portfolio/cover.png",
        tags: ["Java 21", "Quarkus"],
      })
    );
    expect(result.current.isDrawerOpen).toBe(false);
    expect(deleteAdminProject).not.toHaveBeenCalled();
  });

  it("suggests minimum available order and supports reordering projects", async () => {
    const p0 = {
      id: "p0",
      title: "Pelotas",
      slug: "pelotas",
      summary: "Resumo",
      status: "IN_PRODUCTION" as const,
      featured: true,
      published: true,
      coverImageUrl: null,
      liveUrl: null,
      repositoryUrl: null,
      repositoryPrivate: false,
      repositoryNote: null,
      displayOrder: 0,
      tags: [],
      updatedAt: "2026-01-01T00:00:00Z",
    };
    const p2 = { ...p0, id: "p2", title: "Eleven Sports", slug: "eleven", displayOrder: 2 };
    (fetchAdminProjects as jest.Mock).mockResolvedValue([p0, p2]);
    (reorderAdminProjects as jest.Mock).mockResolvedValue([
      { ...p2, displayOrder: 0 },
      { ...p0, displayOrder: 1 },
    ]);
    (triggerAdminRevalidation as jest.Mock).mockResolvedValue(true);

    const { result } = renderHook(() => useAdminProjects());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.openCreate());
    expect(result.current.form.displayOrder).toBe(1);

    await act(async () => {
      await result.current.moveProjectByOffset("p2", -1);
    });
    expect(reorderAdminProjects).toHaveBeenCalledWith(["p2", "p0"]);
    expect(result.current.projects[0].id).toBe("p2");
  });
});
