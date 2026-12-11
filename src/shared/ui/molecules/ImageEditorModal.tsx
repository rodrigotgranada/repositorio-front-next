"use client";

import React from "react";
import { Eraser, RotateCw, Undo2 } from "lucide-react";
import { Badge } from "@/shared/ui/atoms/Badge";
import { Button } from "@/shared/ui/atoms/Button";
import { ImageCropCanvas } from "@/shared/ui/atoms/ImageCropCanvas";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Modal } from "@/shared/ui/atoms/Modal";
import { Text } from "@/shared/ui/atoms/Text";
import type { CropPresetMode } from "@/shared/utils/image-editor";
import { IMAGE_EDITOR_CONSTANTS } from "./ImageEditorModal.constants";
import { Toast } from "./Toast";
import { useImageEditorModal } from "./useImageEditorModal";

export interface ImageEditorModalProps {
  file: File | null;
  defaultMode?: CropPresetMode;
  title?: string;
  onClose: () => void;
  onConfirm: (editedFile: File) => Promise<void> | void;
}

function EditorToolbar({
  isBusy,
  isRemovingBg,
  hasRemovedBg,
  onRotate,
  onRemoveBg,
  onRestore,
}: {
  isBusy: boolean;
  isRemovingBg: boolean;
  hasRemovedBg: boolean;
  onRotate: () => void;
  onRemoveBg: () => void;
  onRestore: () => void;
}) {
  return (
    <LayoutContainer layout="row-wrap" align="center" gap="xs">
      <Button
        size="sm"
        variant="secondary"
        disabled={isBusy}
        leftIcon={<RotateCw size={14} />}
        onClick={onRotate}
      >
        {IMAGE_EDITOR_CONSTANTS.rotateButton}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        isLoading={isRemovingBg}
        disabled={isBusy}
        leftIcon={<Eraser size={14} />}
        onClick={onRemoveBg}
      >
        {isRemovingBg ? IMAGE_EDITOR_CONSTANTS.removingBgLabel : IMAGE_EDITOR_CONSTANTS.removeBgButton}
      </Button>
      {hasRemovedBg ? (
        <>
          <Button
            size="sm"
            variant="ghost"
            disabled={isBusy}
            leftIcon={<Undo2 size={14} />}
            onClick={onRestore}
          >
            {IMAGE_EDITOR_CONSTANTS.restoreOriginalButton}
          </Button>
          <Badge tone="success">{IMAGE_EDITOR_CONSTANTS.bgRemovedBadge}</Badge>
        </>
      ) : null}
    </LayoutContainer>
  );
}

export function ImageEditorModal(rawProps: ImageEditorModalProps) {
  const defaultMode = rawProps.defaultMode ?? "circle";
  const title = rawProps.title ?? IMAGE_EDITOR_CONSTANTS.title;
  const editor = useImageEditorModal(rawProps.file, defaultMode, rawProps.onConfirm);

  return (
    <Modal
      isOpen={Boolean(rawProps.file)}
      onClose={rawProps.onClose}
      title={title}
      size="lg"
      footer={
        <>
          <Button variant="secondary" disabled={editor.isBusy} onClick={rawProps.onClose}>
            {IMAGE_EDITOR_CONSTANTS.cancelButton}
          </Button>
          <Button
            variant="primary"
            isLoading={editor.isExporting}
            disabled={editor.isBusy || !editor.previewSrc}
            onClick={editor.handleConfirm}
          >
            {editor.isExporting
              ? IMAGE_EDITOR_CONSTANTS.exportingLabel
              : IMAGE_EDITOR_CONSTANTS.confirmButton}
          </Button>
        </>
      }
    >
      <LayoutContainer layout="stack" gap="md">
        <Text size="xs" tone="secondary">
          {IMAGE_EDITOR_CONSTANTS.helperText}
        </Text>

        {editor.errorMessage ? (
          <Toast message={editor.errorMessage} type="error" onDismiss={editor.dismissError} />
        ) : null}

        <LayoutContainer layout="row-wrap" align="center" gap="xs">
          {IMAGE_EDITOR_CONSTANTS.presets.map((preset) => (
            <Button
              key={preset.mode}
              size="sm"
              variant={editor.mode === preset.mode ? "primary" : "secondary"}
              disabled={editor.isBusy}
              onClick={() => editor.selectMode(preset.mode)}
            >
              {preset.label}
            </Button>
          ))}
        </LayoutContainer>

        <EditorToolbar
          isBusy={editor.isBusy}
          isRemovingBg={editor.isRemovingBg}
          hasRemovedBg={editor.hasRemovedBg}
          onRotate={editor.rotate}
          onRemoveBg={editor.handleRemoveBackground}
          onRestore={editor.restoreOriginal}
        />

        {editor.previewSrc ? (
          <ImageCropCanvas
            src={editor.previewSrc}
            alt={IMAGE_EDITOR_CONSTANTS.previewAlt}
            crop={editor.crop}
            aspect={editor.aspect}
            circularCrop={editor.circularCrop}
            rotationDeg={editor.rotationDeg}
            disabled={editor.isBusy}
            onChange={(pixelCrop) => editor.setCrop(pixelCrop)}
            onComplete={(pixelCrop) => editor.setCompletedCrop(pixelCrop)}
            onImageLoaded={editor.handleImageLoaded}
          />
        ) : null}
      </LayoutContainer>
    </Modal>
  );
}
