"use client";

import React from "react";

export interface SortableCardProps {
  children: React.ReactNode;
  isDragging?: boolean;
  isDragOver?: boolean;
  onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave?: (event: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;
}

function resolveCardClassName(isDragging: boolean, isDragOver: boolean): string {
  const base =
    "flex flex-col rounded-xl border bg-surface p-5 shadow-sm transition-all cursor-grab active:cursor-grabbing";
  if (isDragOver) {
    return `${base} border-brand ring-2 ring-brand/30`;
  }
  if (isDragging) {
    return `${base} border-border-subtle opacity-50`;
  }
  return `${base} border-border-subtle`;
}

export function SortableCard({
  children,
  isDragging = false,
  isDragOver = false,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
}: SortableCardProps) {
  return (
    <div
      draggable
      data-dragging={isDragging ? "true" : "false"}
      data-drag-over={isDragOver ? "true" : "false"}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={resolveCardClassName(isDragging, isDragOver)}
    >
      {children}
    </div>
  );
}
