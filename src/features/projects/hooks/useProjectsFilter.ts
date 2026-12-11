"use client";

import { useMemo, useState } from "react";
import type { ProjectSummary } from "@/shared/types";

export interface UseProjectsFilterResult {
  selectedTag: string | null;
  searchTerm: string;
  availableTags: string[];
  filteredProjects: ProjectSummary[];
  hasActiveFilter: boolean;
  selectTag: (tag: string | null) => void;
  setSearchTerm: (value: string) => void;
  clearFilters: () => void;
}

function extractSortedTags(projects: ProjectSummary[]): string[] {
  const unique = new Set<string>();
  for (const project of projects) {
    for (const tag of project.tags) {
      unique.add(tag);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function matchesSearch(project: ProjectSummary, query: string): boolean {
  if (!query) {
    return true;
  }
  const haystack = `${project.title} ${project.summary} ${project.tags.join(" ")}`.toLowerCase();
  return haystack.includes(query);
}

export function useProjectsFilter(projects: ProjectSummary[]): UseProjectsFilterResult {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const availableTags = useMemo(() => extractSortedTags(projects), [projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      const tagMatches = !selectedTag || project.tags.includes(selectedTag);
      return tagMatches && matchesSearch(project, normalizedQuery);
    });
  }, [projects, selectedTag, searchTerm]);

  const selectTag = (tag: string | null) => {
    setSelectedTag((current) => (current === tag ? null : tag));
  };

  const clearFilters = () => {
    setSelectedTag(null);
    setSearchTerm("");
  };

  return {
    selectedTag,
    searchTerm,
    availableTags,
    filteredProjects,
    hasActiveFilter: Boolean(selectedTag || searchTerm.trim()),
    selectTag,
    setSearchTerm,
    clearFilters,
  };
}
