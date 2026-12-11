import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IMAGE_EDITOR_CONSTANTS } from "./ImageEditorModal.constants";
import { ImageEditorModal } from "./ImageEditorModal";
import { useImageEditorModal } from "./useImageEditorModal";

jest.mock("./useImageEditorModal", () => ({
  useImageEditorModal: jest.fn(),
}));

describe("ImageEditorModal", () => {
  it("renders all crop preset buttons and triggers background removal and confirm", async () => {
    const user = userEvent.setup();
    const selectMode = jest.fn();
    const handleRemoveBackground = jest.fn();
    const handleConfirm = jest.fn();

    (useImageEditorModal as jest.Mock).mockReturnValue({
      previewSrc: "blob:preview-1",
      hasRemovedBg: false,
      mode: "circle",
      crop: { unit: "%", x: 10, y: 10, width: 80, height: 80 },
      aspect: 1,
      circularCrop: true,
      rotationDeg: 0,
      isRemovingBg: false,
      isExporting: false,
      isBusy: false,
      errorMessage: "",
      setCrop: jest.fn(),
      setCompletedCrop: jest.fn(),
      selectMode,
      handleImageLoaded: jest.fn(),
      rotate: jest.fn(),
      handleRemoveBackground,
      restoreOriginal: jest.fn(),
      handleConfirm,
      dismissError: jest.fn(),
    });

    const file = new File(["img"], "avatar.png", { type: "image/png" });
    render(<ImageEditorModal file={file} onClose={jest.fn()} onConfirm={jest.fn()} />);

    for (const preset of IMAGE_EDITOR_CONSTANTS.presets) {
      expect(screen.getByRole("button", { name: preset.label })).toBeInTheDocument();
    }

    await user.click(screen.getByRole("button", { name: "Corte Livre" }));
    expect(selectMode).toHaveBeenCalledWith("free");

    await user.click(
      screen.getByRole("button", { name: IMAGE_EDITOR_CONSTANTS.removeBgButton })
    );
    expect(handleRemoveBackground).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: IMAGE_EDITOR_CONSTANTS.confirmButton })
    );
    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });
});
