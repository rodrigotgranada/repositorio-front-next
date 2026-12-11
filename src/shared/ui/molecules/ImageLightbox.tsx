"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";
import { Modal } from "@/shared/ui/atoms/Modal";
import { Text } from "@/shared/ui/atoms/Text";
import { SafeImage } from "./SafeImage";

export interface LightboxImageItem {
  url: string;
  caption?: string | null;
}

export interface ImageLightboxProps {
  images: LightboxImageItem[];
  initialIndex?: number;
  isOpen: boolean;
  title?: string;
  previousLabel?: string;
  nextLabel?: string;
  onClose: () => void;
}

interface LightboxFooterProps {
  currentIndex: number;
  total: number;
  previousLabel: string;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
}

const LIGHTBOX_DEFAULTS = {
  initialIndex: 0,
  title: "Visualizacao de imagem",
  previousLabel: "Imagem anterior",
  nextLabel: "Proxima imagem",
};

function LightboxFooter({
  currentIndex,
  total,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
}: LightboxFooterProps) {
  return (
    <LayoutContainer layout="row" align="center" justify="between" fullWidth>
      <Button
        variant="secondary"
        size="sm"
        leftIcon={<ChevronLeft size={16} />}
        ariaLabel={previousLabel}
        onClick={onPrevious}
      >
        {previousLabel}
      </Button>
      <Text size="xs" tone="secondary">
        {currentIndex + 1} / {total}
      </Text>
      <Button
        variant="secondary"
        size="sm"
        leftIcon={<ChevronRight size={16} />}
        ariaLabel={nextLabel}
        onClick={onNext}
      >
        {nextLabel}
      </Button>
    </LayoutContainer>
  );
}

export function ImageLightbox(rawProps: ImageLightboxProps) {
  const props = { ...LIGHTBOX_DEFAULTS, ...rawProps };
  const [selectedOffset, setSelectedOffset] = useState<number | null>(null);

  if (!props.isOpen || props.images.length === 0) {
    return null;
  }

  const total = props.images.length;
  const safeIndex = Math.min(Math.max(selectedOffset ?? props.initialIndex, 0), total - 1);
  const current = props.images[safeIndex];
  const resolvedTitle = current.caption || props.title;

  const handleClose = () => {
    setSelectedOffset(null);
    props.onClose();
  };

  const footer = total > 1 ? (
    <LightboxFooter
      currentIndex={safeIndex}
      total={total}
      previousLabel={props.previousLabel}
      nextLabel={props.nextLabel}
      onPrevious={() => setSelectedOffset(safeIndex === 0 ? total - 1 : safeIndex - 1)}
      onNext={() => setSelectedOffset(safeIndex === total - 1 ? 0 : safeIndex + 1)}
    />
  ) : undefined;

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose} title={resolvedTitle} size="xl" footer={footer}>
      <LayoutContainer layout="stack" gap="sm" align="center">
        <SafeImage src={current.url} alt={resolvedTitle} width={1200} height={720} />
      </LayoutContainer>
    </Modal>
  );
}
