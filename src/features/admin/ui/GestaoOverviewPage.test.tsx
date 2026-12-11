import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminOverview } from "../hooks/useAdminOverview";
import { GestaoOverviewPage } from "./GestaoOverviewPage";

jest.mock("../hooks/useAdminOverview", () => ({
  useAdminOverview: jest.fn(),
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

describe("GestaoOverviewPage", () => {
  it("renders metrics, module switches including adminLinkEnabled and triggers save", async () => {
    const user = userEvent.setup();
    const toggleFlag = jest.fn();
    const toggleOperationalEdit = jest.fn();
    const saveSettings = jest.fn();
    const testEmailDelivery = jest.fn();

    (useAdminOverview as jest.Mock).mockReturnValue({
      isLoading: false,
      isSaving: false,
      isRevalidating: false,
      isTestingEmail: false,
      isOperationalEditable: false,
      metrics: { projectsCount: 3, experiencesCount: 2, messagesCount: 7 },
      feedback: null,
      settingsForm: {
        emailEnabled: true,
        emailFrom: "Portfolio <noreply@dev.com>",
        emailTo: "rtgranada@gmail.com",
        storageProvider: "firebase",
        firebaseBucket: "rodrigo-granada.appspot.com",
        firebaseFolder: "portfolio",
        storagePublicBaseUrl: "/public/media",
        projectsEnabled: true,
        aboutEnabled: true,
        experiencesEnabled: true,
        contactEnabled: true,
        adminLinkEnabled: true,
      },
      toggleOperationalEdit,
      toggleFlag,
      updateTextField: jest.fn(),
      updateStorageProvider: jest.fn(),
      saveSettings,
      revalidateCache: jest.fn(),
      testEmailDelivery,
      dismissFeedback: jest.fn(),
    });

    render(<GestaoOverviewPage />);

    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByLabelText(ADMIN_CONSTANTS.overview.fields.emailFrom)).toBeDisabled();
    await user.click(screen.getByLabelText(ADMIN_CONSTANTS.overview.unlockOperationalLabel));
    expect(toggleOperationalEdit).toHaveBeenCalledWith(true);

    expect(
      screen.getByLabelText(ADMIN_CONSTANTS.overview.switches.adminLinkEnabled)
    ).toBeInTheDocument();

    await user.click(screen.getByLabelText(ADMIN_CONSTANTS.overview.switches.adminLinkEnabled));
    expect(toggleFlag).toHaveBeenCalledWith("adminLinkEnabled", false);

    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.overview.testEmailButton })
    );
    expect(testEmailDelivery).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.overview.saveSettingsButton })
    );
    expect(saveSettings).toHaveBeenCalledTimes(1);
  });

  it("shows warning when email delivery is disabled", () => {
    (useAdminOverview as jest.Mock).mockReturnValue({
      isLoading: false,
      isSaving: false,
      isRevalidating: false,
      isTestingEmail: false,
      isOperationalEditable: false,
      metrics: { projectsCount: 0, experiencesCount: 0, messagesCount: 0 },
      feedback: null,
      settingsForm: {
        emailEnabled: false,
        emailFrom: "Portfolio <onboarding@resend.dev>",
        emailTo: "",
        storageProvider: "local",
        firebaseBucket: "",
        firebaseFolder: "portfolio",
        storagePublicBaseUrl: "/public/media",
        projectsEnabled: true,
        aboutEnabled: true,
        experiencesEnabled: true,
        contactEnabled: true,
        adminLinkEnabled: true,
      },
      toggleOperationalEdit: jest.fn(),
      toggleFlag: jest.fn(),
      updateTextField: jest.fn(),
      updateStorageProvider: jest.fn(),
      saveSettings: jest.fn(),
      revalidateCache: jest.fn(),
      testEmailDelivery: jest.fn(),
      dismissFeedback: jest.fn(),
    });

    render(<GestaoOverviewPage />);
    expect(screen.getByText(ADMIN_CONSTANTS.overview.emailDisabledWarning)).toBeInTheDocument();
  });
});
