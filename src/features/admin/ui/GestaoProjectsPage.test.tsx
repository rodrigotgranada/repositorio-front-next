import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProjects } from "../hooks/useAdminProjects";
import { GestaoProjectsPage } from "./GestaoProjectsPage";

jest.mock("../hooks/useAdminProjects", () => ({
  useAdminProjects: jest.fn(),
}));

jest.mock("./GestaoShell", () => ({
  GestaoShell: ({
    children,
    action,
  }: {
    children: React.ReactNode;
    action?: React.ReactNode;
  }) => (
    <div>
      {action}
      {children}
    </div>
  ),
}));

describe("GestaoProjectsPage", () => {
  it("renders projects list and triggers openCreate / openEdit", async () => {
    const user = userEvent.setup();
    const openCreate = jest.fn();
    const openEdit = jest.fn();

    (useAdminProjects as jest.Mock).mockReturnValue({
      projects: [
        {
          id: "p1",
          title: "Portal EC Pelotas",
          slug: "ec-pelotas",
          summary: "Case 1",
          status: "IN_PRODUCTION",
          featured: true,
          published: true,
          coverImageUrl: null,
          liveUrl: null,
          repositoryUrl: null,
          repositoryPrivate: true,
          repositoryNote: null,
          displayOrder: 0,
          tags: ["Java 21"],
          updatedAt: "2026-01-01T00:00:00Z",
        },
      ],
      isLoading: false,
      isDrawerOpen: false,
      editingId: null,
      form: {
        title: "",
        slug: "",
        summary: "",
        problemStatement: "",
        architectureDecisions: "",
        tradeOffs: "",
        status: "IN_PRODUCTION",
        featured: false,
        published: true,
        coverImageUrl: "",
        liveUrl: "",
        repositoryUrl: "",
        repositoryPrivate: false,
        repositoryNote: "",
        displayOrder: 0,
        tagsText: "",
        gallery: [],
      },
      isSaving: false,
      isUploadingCover: false,
      isUploadingGallery: false,
      pendingImageEdit: null,
      deleteTarget: null,
      isDeleting: false,
      draggingId: null,
      dragOverId: null,
      feedback: null,
      openCreate,
      openEdit,
      closeDrawer: jest.fn(),
      updateField: jest.fn(),
      uploadCover: jest.fn(),
      uploadGalleryItem: jest.fn(),
      openCoverEditor: jest.fn(),
      openGalleryEditor: jest.fn(),
      closeImageEditor: jest.fn(),
      confirmImageEdit: jest.fn(),
      updateGalleryCaption: jest.fn(),
      removeGalleryItem: jest.fn(),
      saveProject: jest.fn(),
      handleDragStart: jest.fn(),
      handleDragOver: jest.fn(),
      handleDragLeave: jest.fn(),
      handleDrop: jest.fn(),
      handleDragEnd: jest.fn(),
      moveProjectByOffset: jest.fn(),
      requestDelete: jest.fn(),
      cancelDelete: jest.fn(),
      confirmDelete: jest.fn(),
      dismissFeedback: jest.fn(),
    });

    render(<GestaoProjectsPage />);

    expect(screen.getByText("#0")).toBeInTheDocument();
    expect(screen.getByText("Portal EC Pelotas")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.projects.newButton }));
    expect(openCreate).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.projects.editButton }));
    expect(openEdit).toHaveBeenCalledWith("p1");
  });
});
