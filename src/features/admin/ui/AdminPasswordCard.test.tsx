import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { updateAdminAccountPassword } from "../services/admin.service";
import { AdminPasswordCard } from "./AdminPasswordCard";

jest.mock("../services/admin.service", () => ({
  updateAdminAccountPassword: jest.fn(),
}));

describe("AdminPasswordCard", () => {
  it("validates and submits new password via AdminPasswordCard", async () => {
    const user = userEvent.setup();
    (updateAdminAccountPassword as jest.Mock).mockResolvedValueOnce(undefined);

    render(<AdminPasswordCard />);

    await user.type(
      screen.getByLabelText(ADMIN_CONSTANTS.profile.password.newPasswordLabel, { exact: false }),
      "SenhaForte@2026"
    );
    await user.type(
      screen.getByLabelText(ADMIN_CONSTANTS.profile.password.confirmPasswordLabel, { exact: false }),
      "SenhaForte@2026"
    );
    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.password.submitButton })
    );

    await waitFor(() => {
      expect(updateAdminAccountPassword).toHaveBeenCalledWith("SenhaForte@2026");
      expect(
        screen.getByText(ADMIN_CONSTANTS.profile.password.successMessage)
      ).toBeInTheDocument();
    });
  });
});
