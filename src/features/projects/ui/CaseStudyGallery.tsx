"use client";

import React from "react";
import { ZoomIn } from "lucide-react";
import type { ProjectGalleryItem } from "@/shared/types";
import { Button, LayoutContainer, Text } from "@/shared/ui/atoms";
import { ImageLightbox, SafeImage, SectionHeader } from "@/shared/ui/molecules";
import { PROJECTS_FEATURE_CONSTANTS } from "../constants/projects.constants";
import { useCaseStudyGallery } from "../hooks/useCaseStudyGallery";

export interface CaseStudyGalleryProps {
  gallery: ProjectGalleryItem[];
  projectTitle: string;
}

export function CaseStudyGallery({ gallery, projectTitle }: CaseStudyGalleryProps) {
  const { items, isOpen, activeIndex, openAt, close } = useCaseStudyGallery(gallery);

  if (items.length === 0) {
    return null;
  }

  return (
    <LayoutContainer as="section" layout="stack" gap="md" ariaLabel={PROJECTS_FEATURE_CONSTANTS.galleryTitle}>
      <SectionHeader
        title={PROJECTS_FEATURE_CONSTANTS.galleryTitle}
        subtitle={PROJECTS_FEATURE_CONSTANTS.gallerySubtitle}
      />

      <LayoutContainer layout="grid-2" gap="md">
        {items.map((item, index) => (
          <LayoutContainer key={`${item.url}-${index}`} layout="card" padding="sm" gap="sm">
            <SafeImage
              src={item.url}
              alt={item.caption || `${projectTitle} — ${index + 1}`}
              width={800}
              height={450}
              fallbackText={PROJECTS_FEATURE_CONSTANTS.galleryFallback}
            />
            <LayoutContainer layout="row" align="center" justify="between" gap="xs">
              <Text size="xs" tone="secondary">
                {item.caption || projectTitle}
              </Text>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ZoomIn size={14} />}
                onClick={() => openAt(index)}
              >
                {PROJECTS_FEATURE_CONSTANTS.galleryZoomLabel}
              </Button>
            </LayoutContainer>
          </LayoutContainer>
        ))}
      </LayoutContainer>

      <ImageLightbox
        images={items}
        initialIndex={activeIndex}
        isOpen={isOpen}
        title={projectTitle}
        onClose={close}
      />
    </LayoutContainer>
  );
}
