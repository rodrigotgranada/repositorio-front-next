"use client";

import Image from "next/image";
import React, { useState } from "react";
import { ImageOff } from "lucide-react";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Text } from "@/shared/ui/atoms/Text";
import { isLocalMediaUrl, resolveMediaSrc } from "@/shared/utils/sanitize";

export interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  width?: number;
  height?: number;
  fallbackText?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  width = 800,
  height = 450,
  fallbackText = "Imagem indisponivel",
  priority = false,
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = resolveMediaSrc(src);
  const hasError = Boolean(resolvedSrc && failedSrc === resolvedSrc);

  if (!resolvedSrc || hasError) {
    return (
      <LayoutContainer layout="surface" padding="md" align="center" justify="center">
        <LayoutContainer layout="stack" gap="xs" align="center">
          <ImageOff size={24} aria-hidden="true" />
          <Text size="xs" tone="secondary">
            {fallbackText}
          </Text>
        </LayoutContainer>
      </LayoutContainer>
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized={isLocalMediaUrl(resolvedSrc)}
      onError={() => setFailedSrc(resolvedSrc)}
    />
  );
}
