import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { ExperienceDrawerForm } from "./ExperienceDrawerForm";

describe("ExperienceDrawerForm", () => {
  it("renders drawer fields and triggers save", async () => {
    const user = userEvent.setup();
    const onSave = jest.fn();

    render(
      <ExperienceDrawerForm
        isOpen
        editingId={null}
        form={{
          title: "Dev Java",
          organization: "Tech",
          type: "WORK",
          location: "Remoto",
          startDate: "2024-01-01",
          endDate: "",
          current: true,
          description: "APIs Quarkus",
          highlights: "Java 21",
          displayOrder: 0,
        }}
        isSaving={false}
        onClose={jest.fn()}
        onUpdate={jest.fn()}
        onSave={onSave}
      />
    );

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.experiences.saveButton }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
