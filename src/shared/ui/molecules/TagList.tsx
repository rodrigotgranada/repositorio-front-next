import React from "react";
import { Badge, type BadgeTone } from "@/shared/ui/atoms/Badge";
import { LayoutContainer } from "@/shared/ui/atoms/LayoutContainer";

export interface TagListProps {
  tags: string[];
  maxVisible?: number;
  tone?: BadgeTone;
}

export function TagList({ tags, maxVisible, tone = "neutral" }: TagListProps) {
  if (!tags || tags.length === 0) {
    return null;
  }

  const limit = maxVisible && maxVisible > 0 ? maxVisible : tags.length;
  const visible = tags.slice(0, limit);
  const remaining = tags.length - visible.length;

  return (
    <LayoutContainer layout="row-wrap" gap="xs" align="center">
      {visible.map((tag) => (
        <Badge key={tag} tone={tone}>
          {tag}
        </Badge>
      ))}
      {remaining > 0 ? <Badge tone="primary">+{remaining}</Badge> : null}
    </LayoutContainer>
  );
}
