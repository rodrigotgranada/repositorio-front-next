"use client";

import { useMemo, useState } from "react";
import type { ProjectGalleryItem } from "@/shared/types";
import type { LightboxImageItem } from "@/shared/ui/molecules";

export interface UseCaseStudyGalleryResult {
  items: LightboxImageItem[];
  isOpen: boolean;
  activeIndex: number;
  openAt: (index: number) => void;
  close: () => void;
}

export function useCaseStudyGallery(gallery: ProjectGalleryItem[]): UseCaseStudyGalleryResult {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<LightboxImageItem[]>(() => {
    return [...gallery]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((item) => ({ url: item.imageUrl, caption: item.caption }));
  }, [gallery]);

  const openAt = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return { items, isOpen, activeIndex, openAt, close };
}
