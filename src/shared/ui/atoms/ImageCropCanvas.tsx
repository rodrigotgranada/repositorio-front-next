"use client";

import React from "react";
import ReactCrop, { type Crop, type PercentCrop, type PixelCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

export interface ImageCropCanvasProps {
  src: string;
  alt: string;
  crop: Crop;
  aspect?: number;
  circularCrop?: boolean;
  rotationDeg?: number;
  disabled?: boolean;
  onChange: (crop: PixelCrop, percentageCrop: PercentCrop) => void;
  onComplete: (crop: PixelCrop, percentageCrop: PercentCrop) => void;
  onImageLoaded: (image: HTMLImageElement) => void;
}

export function ImageCropCanvas({
  src,
  alt,
  crop,
  aspect,
  circularCrop = false,
  rotationDeg = 0,
  disabled = false,
  onChange,
  onComplete,
  onImageLoaded,
}: ImageCropCanvasProps) {
  return (
    <div className="flex max-h-96 w-full items-center justify-center overflow-auto rounded-lg border border-border-subtle bg-surface-elevated p-2">
      <ReactCrop
        crop={crop}
        aspect={aspect}
        circularCrop={circularCrop}
        disabled={disabled}
        keepSelection
        onChange={onChange}
        onComplete={onComplete}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onLoad={(event) => onImageLoaded(event.currentTarget)}
          style={{ transform: `rotate(${rotationDeg}deg)` }}
          className="max-h-80 w-auto max-w-full object-contain"
        />
      </ReactCrop>
    </div>
  );
}
