import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminExperiences } from "../hooks/useAdminExperiences";
import { GestaoExperiencesPage } from "./GestaoExperiencesPage";

jest.mock("../hooks/useAdminExperiences", () => ({
  useAdminExperiences: jest.fn(),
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

describe("GestaoExperiencesPage", () => {
  it("renders experience items and triggers openCreate / openEdit", async () => {
    const user = userEvent.setup();
    const openCreate = jest.fn();
    const openEdit = jest.fn();
    const exp = {
      id: "e1",
      title: "Engenheiro Java",
      organization: "Studio",
      type: "WORK" as const,
      location: "Remoto",
      startDate: "2024-01-01T00:00:00Z",
      endDate: null,
      current: true,
      description: "Quarkus",
      highlights: null,
      displayOrder: 0,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    };

    (useAdminExperiences as jest.Mock).mockReturnValue({
      experiences: [exp],
      isLoading: false,
      isDrawerOpen: false,
      editingId: null,
      form: {
        title: "",
        organization: "",
        type: "WORK",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
        highlights: "",
        displayOrder: 0,
      },
      isSaving: false,
      deleteTarget: null,
      isDeleting: false,
      feedback: null,
      openCreate,
      openEdit,
      closeDrawer: jest.fn(),
      updateField: jest.fn(),
      saveExperience: jest.fn(),
      requestDelete: jest.fn(),
      cancelDelete: jest.fn(),
      confirmDelete: jest.fn(),
      dismissFeedback: jest.fn(),
    });

    render(<GestaoExperiencesPage />);

    expect(screen.getByText("Engenheiro Java")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.experiences.newButton }));
    expect(openCreate).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.experiences.editButton }));
    expect(openEdit).toHaveBeenCalledWith(exp);
  });
});
