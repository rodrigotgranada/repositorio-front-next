"use client";

import React from "react";
import { resolveMediaSrc } from "@/shared/utils/sanitize";

export interface PdfPreviewProps {
  src: string | null | undefined;
  title: string;
}

export function PdfPreview({ src, title }: PdfPreviewProps) {
  const resolvedSrc = resolveMediaSrc(src);
  if (!resolvedSrc) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface">
      <iframe src={resolvedSrc} title={title} className="h-44 w-full" />
    </div>
  );
}
