import {
  buildInitialCrop,
  CROP_PRESET_ASPECT,
  exportEditedImageFile,
  removeImageBackground,
  resolveOutputFileName,
} from "./image-editor";

jest.mock("@imgly/background-removal", () => ({
  removeBackground: jest.fn(),
}));

describe("image-editor utils", () => {
  it("computes aspect presets, full-image initial crop and output png filename", () => {
    expect(CROP_PRESET_ASPECT.circle).toBe(1);
    expect(CROP_PRESET_ASPECT["rect-16-9"]).toBeCloseTo(16 / 9);
    expect(CROP_PRESET_ASPECT.free).toBeUndefined();
    expect(buildInitialCrop("full")).toEqual({ unit: "%", x: 0, y: 0, width: 100, height: 100 });
    expect(buildInitialCrop("circle")).toEqual({ unit: "%", x: 10, y: 10, width: 80, height: 80 });
    expect(resolveOutputFileName("foto-perfil.jpg")).toBe("foto-perfil.png");
  });

  it("exports cropped image file from canvas 2D context", async () => {
    const mockCtx = {
      beginPath: jest.fn(),
      arc: jest.fn(),
      closePath: jest.fn(),
      clip: jest.fn(),
      translate: jest.fn(),
      rotate: jest.fn(),
      drawImage: jest.fn(),
    };
    const mockCanvas = {
      width: 0,
      height: 0,
      getContext: jest.fn(() => mockCtx),
      toBlob: jest.fn((cb: (b: Blob | null) => void) => cb(new Blob(["png"], { type: "image/png" }))),
    } as unknown as HTMLCanvasElement;

    const createSpy = jest.spyOn(document, "createElement").mockReturnValueOnce(mockCanvas);
    const img = {
      naturalWidth: 400,
      naturalHeight: 400,
      width: 200,
      height: 200,
    } as unknown as HTMLImageElement;

    const file = await exportEditedImageFile({
      imageElement: img,
      completedCrop: { unit: "px", x: 25, y: 25, width: 100, height: 100 },
      mode: "circle",
      rotationDeg: 90,
      fileName: "avatar.webp",
    });

    expect(file.name).toBe("avatar.png");
    expect(file.type).toBe("image/png");
    expect(mockCtx.clip).toHaveBeenCalled();
    expect(mockCtx.drawImage).toHaveBeenCalledWith(img, 50, 50, 200, 200, -100, -100, 200, 200);
    createSpy.mockRestore();
  });

  it("delegates background removal to @imgly/background-removal", async () => {
    const bgModule = await import("@imgly/background-removal");
    const outBlob = new Blob(["transparent"], { type: "image/png" });
    (bgModule.removeBackground as jest.Mock).mockResolvedValueOnce(outBlob);

    const result = await removeImageBackground("blob:local-preview");
    expect(result).toBe(outBlob);
  });
});
