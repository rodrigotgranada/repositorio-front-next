import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./Select";

describe("Select", () => {
  it("renders options and handles selection", async () => {
    const user = userEvent.setup();
    render(
      <Select
        aria-label="Status"
        defaultValue="IN_PRODUCTION"
        options={[
          { value: "IN_PRODUCTION", label: "Em Producao" },
          { value: "ARCHIVED", label: "Arquivado" },
        ]}
      />
    );

    const select = screen.getByLabelText("Status");
    await user.selectOptions(select, "ARCHIVED");
    expect(select).toHaveValue("ARCHIVED");
  });
});
