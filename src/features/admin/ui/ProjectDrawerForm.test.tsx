import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { ProjectDrawerForm } from "./ProjectDrawerForm";

describe("ProjectDrawerForm", () => {
  it("renders Drawer form fields and triggers save", async () => {
    const user = userEvent.setup();
    const onSave = jest.fn();

    render(
      <ProjectDrawerForm
        isOpen
        editingId={null}
        form={{
          title: "EC Pelotas",
          slug: "",
          summary: "Portal",
          problemStatement: "P",
          architectureDecisions: "A",
          tradeOffs: "T",
          status: "IN_PRODUCTION",
          featured: true,
          published: true,
          coverImageUrl: "",
          liveUrl: "",
          repositoryUrl: "",
          repositoryPrivate: true,
          repositoryNote: "Privado",
          displayOrder: 0,
          tagsText: "Java 21",
          gallery: [],
        }}
        isSaving={false}
        isUploadingCover={false}
        isUploadingGallery={false}
        onClose={jest.fn()}
        onUpdate={jest.fn()}
        onUploadCover={jest.fn()}
        onUploadGallery={jest.fn()}
        onUpdateCaption={jest.fn()}
        onRemoveGalleryItem={jest.fn()}
        onSave={onSave}
      />
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog.firstElementChild?.className).toContain("max-w-5xl");
    expect(screen.getByText(ADMIN_CONSTANTS.projects.sections.identityTitle)).toBeInTheDocument();
    expect(screen.getByText(ADMIN_CONSTANTS.projects.sections.caseStudyTitle)).toBeInTheDocument();
    expect(screen.getByText(ADMIN_CONSTANTS.projects.sections.mediaTitle)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.projects.saveButton }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
