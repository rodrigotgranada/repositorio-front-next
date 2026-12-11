import type { Crop, PixelCrop } from "react-image-crop";

export type CropPresetMode = "full" | "circle" | "square" | "rect-4-3" | "rect-16-9" | "free";

export const CROP_PRESET_ASPECT: Record<CropPresetMode, number | undefined> = {
  full: undefined,
  circle: 1,
  square: 1,
  "rect-4-3": 4 / 3,
  "rect-16-9": 16 / 9,
  free: undefined,
};

export interface ExportImageOptions {
  imageElement: HTMLImageElement;
  completedCrop: PixelCrop | null;
  mode: CropPresetMode;
  rotationDeg?: number;
  fileName: string;
}

export function buildInitialCrop(mode: CropPresetMode): Crop {
  if (mode === "full") {
    return { unit: "%", x: 0, y: 0, width: 100, height: 100 };
  }
  return { unit: "%", x: 10, y: 10, width: 80, height: 80 };
}

export function resolveOutputFileName(originalName: string): string {
  const clean = originalName.trim().replace(/\.[^.]+$/, "");
  return `${clean || "avatar-editado"}.png`;
}

export async function removeImageBackground(source: Blob | string): Promise<Blob> {
  const bgModule = await import("@imgly/background-removal");
  return bgModule.removeBackground(source);
}

function resolveCropPixels(
  image: HTMLImageElement,
  completedCrop: PixelCrop | null,
  mode: CropPresetMode
) {
  const naturalW = image.naturalWidth || image.width;
  const naturalH = image.naturalHeight || image.height;
  if (mode === "full" || !completedCrop || completedCrop.width <= 0 || completedCrop.height <= 0) {
    return { sx: 0, sy: 0, sw: naturalW, sh: naturalH };
  }
  const scaleX = naturalW / (image.width || naturalW);
  const scaleY = naturalH / (image.height || naturalH);
  return {
    sx: Math.max(0, Math.round(completedCrop.x * scaleX)),
    sy: Math.max(0, Math.round(completedCrop.y * scaleY)),
    sw: Math.max(1, Math.round(completedCrop.width * scaleX)),
    sh: Math.max(1, Math.round(completedCrop.height * scaleY)),
  };
}

function renderCroppedCanvas(
  image: HTMLImageElement,
  cropRect: { sx: number; sy: number; sw: number; sh: number },
  mode: CropPresetMode,
  rotationDeg: number
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const normalizedRot = ((rotationDeg % 360) + 360) % 360;
  const swapDims = normalizedRot === 90 || normalizedRot === 270;
  const outW = swapDims ? cropRect.sh : cropRect.sw;
  const outH = swapDims ? cropRect.sw : cropRect.sh;
  canvas.width = outW;
  canvas.height = outH;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable.");
  }

  if (mode === "circle") {
    ctx.beginPath();
    ctx.arc(outW / 2, outH / 2, Math.min(outW, outH) / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  }

  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((normalizedRot * Math.PI) / 180);
  ctx.drawImage(
    image,
    cropRect.sx,
    cropRect.sy,
    cropRect.sw,
    cropRect.sh,
    -cropRect.sw / 2,
    -cropRect.sh / 2,
    cropRect.sw,
    cropRect.sh
  );
  return canvas;
}

export function exportEditedImageFile({
  imageElement,
  completedCrop,
  mode,
  rotationDeg = 0,
  fileName,
}: ExportImageOptions): Promise<File> {
  const cropRect = resolveCropPixels(imageElement, completedCrop, mode);
  const canvas = renderCroppedCanvas(imageElement, cropRect, mode, rotationDeg);
  const targetName = resolveOutputFileName(fileName);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Failed to export edited image."));
        return;
      }
      resolve(new File([blob], targetName, { type: "image/png" }));
    }, "image/png");
  });
}
