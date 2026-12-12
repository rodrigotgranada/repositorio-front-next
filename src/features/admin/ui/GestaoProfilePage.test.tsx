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
  it("renders per-section save buttons and dynamic social links controls", async () => {
    const user = userEvent.setup();
    const saveBasicInfo = jest.fn();
    const saveChannels = jest.fn();
    const saveMedia = jest.fn();
    const saveStacks = jest.fn();
    const addSocialLink = jest.fn();
    const createCategory = jest.fn();

    (useAdminProfile as jest.Mock).mockReturnValue({
      isLoading: false,
      savingSection: null,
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
        avatarUrl: "/public/media/avatar.png",
        resumePdfUrl: "/public/media/curriculo.pdf",
        stacks: [],
        socialLinks: [{ network: "INSTAGRAM", handle: "rodrigotgranada", displayOrder: 0 }],
      },
      updateField: jest.fn(),
      addSocialLink,
      updateSocialLink: jest.fn(),
      removeSocialLink: jest.fn(),
      stackTabs: {
        categories: ["Back-end & APIs"],
        activeCategory: "Back-end & APIs",
        categoryCounts: { "Back-end & APIs": 1 },
        activeItems: [{ item: { category: "Back-end & APIs", name: "Quarkus 3", displayOrder: 0 }, globalIndex: 0 }],
        newCategoryName: "",
        newTechName: "",
        setNewCategoryName: jest.fn(),
        setNewTechName: jest.fn(),
        selectCategory: jest.fn(),
        createCategory,
        removeCategory: jest.fn(),
        addTechsToActiveCategory: jest.fn(),
        updateTechName: jest.fn(),
        removeTechAt: jest.fn(),
      },
      uploadAvatar: jest.fn(),
      openAvatarEditor: jest.fn(),
      closeAvatarEditor: jest.fn(),
      confirmAvatarUpload: jest.fn(),
      uploadResumePdf: jest.fn(),
      saveBasicInfo,
      saveChannels,
      saveMedia,
      saveStacks,
      dismissFeedback: jest.fn(),
    });

    render(<GestaoProfilePage />);

    expect(screen.getByText(ADMIN_CONSTANTS.profile.fields.avatarPreviewTitle)).toBeInTheDocument();
    expect(
      screen.getByTitle(ADMIN_CONSTANTS.profile.fields.resumePreviewTitle)
    ).toBeInTheDocument();

    expect(screen.getByText("https://instagram.com/")).toBeInTheDocument();
    const previewLink = screen.getByRole("link", {
      name: `${ADMIN_CONSTANTS.profile.fields.openSocialLinkAria}: https://instagram.com/rodrigotgranada`,
    });
    expect(previewLink).toHaveAttribute("href", "https://instagram.com/rodrigotgranada");

    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.fields.addSocialButton })
    );
    expect(addSocialLink).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.fields.createCategoryButton })
    );
    expect(createCategory).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveBasicButton }));
    expect(saveBasicInfo).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveChannelsButton })
    );
    expect(saveChannels).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveMediaButton }));
    expect(saveMedia).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.profile.saveStacksButton }));
    expect(saveStacks).toHaveBeenCalledTimes(1);
  });
});
