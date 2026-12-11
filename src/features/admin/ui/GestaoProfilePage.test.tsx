import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProfile } from "../hooks/useAdminProfile";
import { GestaoProfilePage } from "./GestaoProfilePage";

jest.mock("../hooks/useAdminProfile", () => ({
  useAdminProfile: jest.fn(),
}));

jest.mock("./GestaoShell", () => ({
  GestaoShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe("GestaoProfilePage", () => {
  it("renders profile fields, stack controls and triggers saveProfile", async () => {
    const user = userEvent.setup();
    const saveProfile = jest.fn();
    const addStack = jest.fn();

    (useAdminProfile as jest.Mock).mockReturnValue({
      isLoading: false,
      isSaving: false,
      isUploadingAvatar: false,
      isUploadingResume: false,
      pendingAvatarFile: null,
      feedback: null,
      form: {
        fullName: "Rodrigo Granada",
        headline: "Java & Next.js",
        pitch: "Pitch",
        bio: "Bio",
        location: "Pelotas",
        availabilityStatus: "OPEN_TO_WORK",
        contactEmail: "rtgranada@gmail.com",
        githubUrl: "",
        linkedinUrl: "",
        whatsappUrl: "",
        instagramUrl: "",
        twitterUrl: "",
        avatarUrl: "",
        resumePdfUrl: "",
        stacks: [],
      },
      updateField: jest.fn(),
      addStack,
      updateStack: jest.fn(),
      removeStack: jest.fn(),
      uploadAvatar: jest.fn(),
      openAvatarEditor: jest.fn(),
      closeAvatarEditor: jest.fn(),
      confirmAvatarUpload: jest.fn(),
      uploadResumePdf: jest.fn(),
      saveProfile,
      dismissFeedback: jest.fn(),
    });

    render(<GestaoProfilePage />);

    expect(screen.getByText(ADMIN_CONSTANTS.profile.fields.socialTitle)).toBeInTheDocument();
    expect(screen.getByLabelText(ADMIN_CONSTANTS.profile.fields.instagramUrl)).toBeInTheDocument();
    expect(screen.getByLabelText(ADMIN_CONSTANTS.profile.fields.twitterUrl)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.addStackButton }));
    expect(addStack).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveButton }));
    expect(saveProfile).toHaveBeenCalledTimes(1);
    expect(screen.getByText(ADMIN_CONSTANTS.profile.password.title)).toBeInTheDocument();
  });
});
