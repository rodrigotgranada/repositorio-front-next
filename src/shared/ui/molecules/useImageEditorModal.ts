"use client";

import { useEffect, useRef, useState } from "react";
import { centerCrop, makeAspectCrop, type Crop, type PixelCrop } from "react-image-crop";
import {
  buildInitialCrop,
  CROP_PRESET_ASPECT,
  exportEditedImageFile,
  removeImageBackground,
  type CropPresetMode,
} from "@/shared/utils/image-editor";
import { IMAGE_EDITOR_CONSTANTS } from "./ImageEditorModal.constants";

function createCenteredAspectCrop(width: number, height: number, aspect: number): Crop {
  return centerCrop(
    makeAspectCrop({ unit: "%", width: 80 }, aspect, width, height),
    width,
    height
  );
}

function safeRevokeObjectUrl(url: string | null | undefined): void {
  if (url && typeof URL.revokeObjectURL === "function") {
    URL.revokeObjectURL(url);
  }
}

export function useImageEditorModal(
  file: File | null,
  defaultMode: CropPresetMode,
  onConfirm: (editedFile: File) => Promise<void> | void
) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [mode, setMode] = useState<CropPresetMode>(defaultMode);
  const [crop, setCrop] = useState<Crop>(buildInitialCrop(defaultMode));
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [editedBgUrl, setEditedBgUrl] = useState<string | null>(null);
  const [isRemovingBg, setIsRemovingBg] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!file) {
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    let active = true;
    queueMicrotask(() => {
      if (!active) {
        return;
      }
      setOriginalUrl(objectUrl);
      setEditedBgUrl(null);
      setMode(defaultMode);
      setCrop(buildInitialCrop(defaultMode));
      setCompletedCrop(null);
      setRotationDeg(0);
      setErrorMessage("");
    });
    return () => {
      active = false;
      safeRevokeObjectUrl(objectUrl);
    };
  }, [file, defaultMode]);

  useEffect(() => {
    return () => {
      safeRevokeObjectUrl(editedBgUrl);
    };
  }, [editedBgUrl]);

  const selectMode = (nextMode: CropPresetMode) => {
    setMode(nextMode);
    const aspect = CROP_PRESET_ASPECT[nextMode];
    if (aspect && imgRef.current) {
      setCrop(createCenteredAspectCrop(imgRef.current.width, imgRef.current.height, aspect));
      return;
    }
    setCrop(buildInitialCrop(nextMode));
  };

  const handleImageLoaded = (image: HTMLImageElement) => {
    imgRef.current = image;
    const aspect = CROP_PRESET_ASPECT[mode];
    if (aspect) {
      setCrop(createCenteredAspectCrop(image.width, image.height, aspect));
    }
  };

  const rotate = () => setRotationDeg((prev) => (prev + 90) % 360);

  const handleRemoveBackground = async () => {
    const source = editedBgUrl || originalUrl;
    if (!source) {
      return;
    }
    setIsRemovingBg(true);
    setErrorMessage("");
    try {
      const transparentBlob = await removeImageBackground(source);
      const nextUrl = URL.createObjectURL(transparentBlob);
      setEditedBgUrl(nextUrl);
    } catch {
      setErrorMessage(IMAGE_EDITOR_CONSTANTS.bgRemovalError);
    } finally {
      setIsRemovingBg(false);
    }
  };

  const restoreOriginal = () => {
    setEditedBgUrl(null);
    setErrorMessage("");
  };

  const handleConfirm = async () => {
    if (!file || !imgRef.current) {
      return;
    }
    setIsExporting(true);
    setErrorMessage("");
    try {
      const editedFile = await exportEditedImageFile({
        imageElement: imgRef.current,
        completedCrop,
        mode,
        rotationDeg,
        fileName: file.name,
      });
      await onConfirm(editedFile);
    } catch {
      setErrorMessage(IMAGE_EDITOR_CONSTANTS.exportError);
    } finally {
      setIsExporting(false);
    }
  };

  return {
    previewSrc: editedBgUrl || originalUrl,
    hasRemovedBg: Boolean(editedBgUrl),
    mode,
    crop,
    aspect: CROP_PRESET_ASPECT[mode],
    circularCrop: mode === "circle",
    rotationDeg,
    isRemovingBg,
    isExporting,
    isBusy: isRemovingBg || isExporting,
    errorMessage,
    setCrop,
    setCompletedCrop,
    selectMode,
    handleImageLoaded,
    rotate,
    handleRemoveBackground,
    restoreOriginal,
    handleConfirm,
    dismissError: () => setErrorMessage(""),
  };
}
