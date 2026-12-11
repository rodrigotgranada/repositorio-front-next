import { act, renderHook, waitFor } from "@testing-library/react";
import { exportEditedImageFile, removeImageBackground } from "@/shared/utils/image-editor";
import { useImageEditorModal } from "./useImageEditorModal";

jest.mock("@/shared/utils/image-editor", () => {
  const actual = jest.requireActual("@/shared/utils/image-editor");
  return {
    ...actual,
    exportEditedImageFile: jest.fn(),
    removeImageBackground: jest.fn(),
  };
});

describe("useImageEditorModal", () => {
  const originalCreate = URL.createObjectURL;
  const originalRevoke = URL.revokeObjectURL;

  beforeEach(() => {
    jest.clearAllMocks();
    let seq = 0;
    URL.createObjectURL = jest.fn(() => `blob:preview-${++seq}`);
    URL.revokeObjectURL = jest.fn();
  });

  afterEach(() => {
    URL.createObjectURL = originalCreate;
    URL.revokeObjectURL = originalRevoke;
  });

  it("switches crop modes, removes background and exports file on confirm", async () => {
    const file = new File(["img"], "avatar.jpg", { type: "image/jpeg" });
    const onConfirm = jest.fn();
    const outFile = new File(["png"], "avatar.png", { type: "image/png" });
    (removeImageBackground as jest.Mock).mockResolvedValueOnce(new Blob(["bg-free"]));
    (exportEditedImageFile as jest.Mock).mockResolvedValueOnce(outFile);

    const { result } = renderHook(() => useImageEditorModal(file, "circle", onConfirm));

    await waitFor(() => expect(result.current.previewSrc).toBe("blob:preview-1"));
    expect(result.current.circularCrop).toBe(true);

    act(() => result.current.selectMode("free"));
    expect(result.current.mode).toBe("free");
    expect(result.current.aspect).toBeUndefined();

    act(() => result.current.rotate());
    expect(result.current.rotationDeg).toBe(90);

    await act(async () => {
      await result.current.handleRemoveBackground();
    });
    expect(result.current.hasRemovedBg).toBe(true);

    act(() => result.current.handleImageLoaded({ width: 200, height: 200 } as HTMLImageElement));
    await act(async () => {
      await result.current.handleConfirm();
    });
    expect(onConfirm).toHaveBeenCalledWith(outFile);
  });
});
