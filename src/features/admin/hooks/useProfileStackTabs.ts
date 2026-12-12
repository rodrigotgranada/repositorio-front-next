"use client";

import { useMemo, useState } from "react";
import type { ProfileStackItem } from "@/shared/types";

export interface IndexedStackItem {
  item: ProfileStackItem;
  globalIndex: number;
}

function collectCategories(stacks: ProfileStackItem[], customCategories: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of stacks) {
    const trimmed = item.category.trim();
    const key = trimmed.toLowerCase();
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }

  for (const cat of customCategories) {
    const trimmed = cat.trim();
    const key = trimmed.toLowerCase();
    if (trimmed && !seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }

  return result;
}

function findMatchingCategory(categories: string[], target: string): string | undefined {
  const key = target.trim().toLowerCase();
  return categories.find((cat) => cat.trim().toLowerCase() === key);
}

function mergeCategoryTechs(
  prev: ProfileStackItem[],
  activeCategory: string,
  parts: string[]
): ProfileStackItem[] {
  const activeKey = activeCategory.toLowerCase();
  const existingNames = new Set(
    prev
      .filter((item) => item.category.trim().toLowerCase() === activeKey)
      .map((item) => item.name.trim().toLowerCase())
  );
  const next = [...prev];
  for (const name of parts) {
    if (!existingNames.has(name.toLowerCase())) {
      existingNames.add(name.toLowerCase());
      next.push({ category: activeCategory, name, displayOrder: next.length });
    }
  }
  return next;
}

export function useProfileStackTabs(
  stacks: ProfileStackItem[],
  updateStacks: (updater: (prev: ProfileStackItem[]) => ProfileStackItem[]) => void
) {
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newTechName, setNewTechName] = useState("");

  const categories = useMemo(
    () => collectCategories(stacks, customCategories),
    [stacks, customCategories]
  );

  const activeCategory = useMemo(() => {
    if (selectedCategory) {
      const matched = findMatchingCategory(categories, selectedCategory);
      if (matched) {
        return matched;
      }
    }
    return categories[0] ?? null;
  }, [categories, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of categories) {
      counts[cat] = 0;
    }
    for (const item of stacks) {
      const matched = findMatchingCategory(categories, item.category);
      if (matched) {
        counts[matched] = (counts[matched] ?? 0) + 1;
      }
    }
    return counts;
  }, [categories, stacks]);

  const activeItems = useMemo<IndexedStackItem[]>(() => {
    if (!activeCategory) {
      return [];
    }
    const activeKey = activeCategory.toLowerCase();
    return stacks
      .map((item, globalIndex) => ({ item, globalIndex }))
      .filter((entry) => entry.item.category.trim().toLowerCase() === activeKey);
  }, [activeCategory, stacks]);

  const createCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) {
      return;
    }
    const existing = findMatchingCategory(categories, trimmed);
    if (existing) {
      setSelectedCategory(existing);
      setNewCategoryName("");
      return;
    }
    setCustomCategories((prev) => [...prev, trimmed]);
    setSelectedCategory(trimmed);
    setNewCategoryName("");
  };

  const removeCategory = (category: string) => {
    const key = category.trim().toLowerCase();
    setCustomCategories((prev) => prev.filter((c) => c.trim().toLowerCase() !== key));
    updateStacks((prev) => prev.filter((item) => item.category.trim().toLowerCase() !== key));
    if (selectedCategory?.trim().toLowerCase() === key) {
      setSelectedCategory(null);
    }
  };

  const addTechsToActiveCategory = () => {
    if (!activeCategory) {
      return;
    }
    const parts = newTechName
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length === 0) {
      return;
    }

    updateStacks((prev) => mergeCategoryTechs(prev, activeCategory, parts));
    setNewTechName("");
  };

  const updateTechName = (globalIndex: number, name: string) => {
    updateStacks((prev) =>
      prev.map((item, idx) => (idx === globalIndex ? { ...item, name } : item))
    );
  };

  const removeTechAt = (globalIndex: number) => {
    updateStacks((prev) => prev.filter((_, idx) => idx !== globalIndex));
  };

  return {
    categories,
    activeCategory,
    categoryCounts,
    activeItems,
    newCategoryName,
    newTechName,
    setNewCategoryName,
    setNewTechName,
    selectCategory: setSelectedCategory,
    createCategory,
    removeCategory,
    addTechsToActiveCategory,
    updateTechName,
    removeTechAt,
  };
}
