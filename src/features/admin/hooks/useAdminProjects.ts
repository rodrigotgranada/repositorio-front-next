"use client";

import React, { useCallback, useEffect, useState } from "react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type {
  ProjectDetail,
  ProjectGalleryItem,
  ProjectStatus,
  ProjectSummary,
  UpsertProjectPayload,
} from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjectById,
  fetchAdminProjects,
  reorderAdminProjects,
  triggerAdminRevalidation,
  updateAdminProject,
} from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export interface ProjectFormState {
  title: string;
  slug: string;
  summary: string;
  problemStatement: string;
  architectureDecisions: string;
  tradeOffs: string;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  coverImageUrl: string;
  liveUrl: string;
  repositoryUrl: string;
  repositoryPrivate: boolean;
  repositoryNote: string;
  displayOrder: number;
  tagsText: string;
  gallery: ProjectGalleryItem[];
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  summary: "",
  problemStatement: "",
  architectureDecisions: "",
  tradeOffs: "",
  status: "IN_PRODUCTION",
  featured: false,
  published: true,
  coverImageUrl: "",
  liveUrl: "",
  repositoryUrl: "",
  repositoryPrivate: false,
  repositoryNote: "",
  displayOrder: 0,
  tagsText: "",
  gallery: [],
};

function findMinimumAvailableOrder(projects: ProjectSummary[]): number {
  const used = new Set(projects.map((p) => p.displayOrder));
  let candidate = 0;
  while (used.has(candidate)) {
    candidate += 1;
  }
  return candidate;
}

function moveItemByIndex<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

function detailToForm(detail: ProjectDetail): ProjectFormState {
  return {
    title: detail.title,
    slug: detail.slug,
    summary: detail.summary,
    problemStatement: detail.problemStatement,
    architectureDecisions: detail.architectureDecisions,
    tradeOffs: detail.tradeOffs,
    status: detail.status,
    featured: detail.featured,
    published: detail.published,
    coverImageUrl: detail.coverImageUrl ?? "",
    liveUrl: detail.liveUrl ?? "",
    repositoryUrl: detail.repositoryUrl ?? "",
    repositoryPrivate: detail.repositoryPrivate,
    repositoryNote: detail.repositoryNote ?? "",
    displayOrder: detail.displayOrder,
    tagsText: detail.tags.join(", "),
    gallery: detail.gallery,
  };
}

function formToPayload(form: ProjectFormState): UpsertProjectPayload {
  const tags = form.tagsText
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    title: form.title,
    slug: form.slug.trim() || null,
    summary: form.summary,
    problemStatement: form.problemStatement,
    architectureDecisions: form.architectureDecisions,
    tradeOffs: form.tradeOffs,
    status: form.status,
    featured: form.featured,
    published: form.published,
    coverImageUrl: form.coverImageUrl.trim() || null,
    liveUrl: form.liveUrl.trim() || null,
    repositoryUrl: form.repositoryUrl.trim() || null,
    repositoryPrivate: form.repositoryPrivate,
    repositoryNote: form.repositoryNote.trim() || null,
    displayOrder: Number.isFinite(form.displayOrder) ? form.displayOrder : 0,
    tags,
    gallery: form.gallery.map((item, idx) => ({
      imageUrl: item.imageUrl,
      caption: item.caption?.trim() || null,
      displayOrder: idx,
    })),
  };
}

export function useAdminProjects() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);
  const [pendingImageEdit, setPendingImageEdit] = useState<{
    file: File;
    target: "cover" | "gallery";
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProjectSummary | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      setProjects(await fetchAdminProjects());
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.loadError });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!accessToken) {
      return;
    }
    let active = true;
    fetchAdminProjects()
      .then((items) => {
        if (active) {
          setProjects(items);
        }
      })
      .catch(() => {
        if (active) {
          setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.loadError });
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [accessToken]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, displayOrder: findMinimumAvailableOrder(projects) });
    setIsDrawerOpen(true);
  };

  const openEdit = async (id: string) => {
    try {
      const detail = await fetchAdminProjectById(id);
      setEditingId(detail.id);
      setForm(detailToForm(detail));
      setIsDrawerOpen(true);
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.loadError });
    }
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const updateField = <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const uploadCover = async (file: File) => {
    setIsUploadingCover(true);
    setFeedback(null);
    try {
      const uploaded = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, coverImageUrl: uploaded.url }));
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.uploadError });
    } finally {
      setIsUploadingCover(false);
    }
  };

  const uploadGalleryItem = async (file: File) => {
    setIsUploadingGallery(true);
    setFeedback(null);
    try {
      const uploaded = await uploadMediaFile(file);
      setForm((prev) => ({
        ...prev,
        gallery: [
          ...prev.gallery,
          { imageUrl: uploaded.url, caption: "", displayOrder: prev.gallery.length },
        ],
      }));
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.uploadError });
    } finally {
      setIsUploadingGallery(false);
    }
  };

  const updateGalleryCaption = (index: number, caption: string) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, idx) => (idx === index ? { ...item, caption } : item)),
    }));
  };

  const removeGalleryItem = (index: number) => {
    setForm((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, idx) => idx !== index),
    }));
  };

  const saveProject = async () => {
    if (isUploadingCover || isUploadingGallery) {
      return;
    }
    setIsSaving(true);
    setFeedback(null);
    try {
      const payload = formToPayload(form);
      if (editingId) {
        await updateAdminProject(editingId, payload);
      } else {
        await createAdminProject(payload);
      }
      await loadProjects();
      await triggerAdminRevalidation(accessToken);
      setIsDrawerOpen(false);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.projects.saveSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.saveError });
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return;
    }
    setIsDeleting(true);
    try {
      await deleteAdminProject(deleteTarget.id);
      await loadProjects();
      await triggerAdminRevalidation(accessToken);
      setDeleteTarget(null);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.projects.deleteSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.loadError });
    } finally {
      setIsDeleting(false);
    }
  };

  const openCoverEditor = (file: File) => {
    setPendingImageEdit({ file, target: "cover" });
  };

  const openGalleryEditor = (file: File) => {
    setPendingImageEdit({ file, target: "gallery" });
  };

  const closeImageEditor = () => {
    setPendingImageEdit(null);
  };

  const confirmImageEdit = async (editedFile: File) => {
    const target = pendingImageEdit?.target ?? "cover";
    setPendingImageEdit(null);
    if (target === "cover") {
      await uploadCover(editedFile);
      return;
    }
    await uploadGalleryItem(editedFile);
  };

  const applyReorder = async (fromIndex: number, toIndex: number) => {
    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex || toIndex >= projects.length) {
      return;
    }
    const previous = projects;
    const optimistic = moveItemByIndex(projects, fromIndex, toIndex).map((item, idx) => ({
      ...item,
      displayOrder: idx,
    }));
    setProjects(optimistic);
    setFeedback(null);
    try {
      const updated = await reorderAdminProjects(optimistic.map((item) => item.id));
      setProjects(updated);
      await triggerAdminRevalidation(accessToken);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.projects.reorderSuccess });
    } catch {
      setProjects(previous);
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.projects.reorderError });
    }
  };

  const handleDragStart = (id: string, event: React.DragEvent<HTMLDivElement>) => {
    setDraggingId(id);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (id: string, event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dragOverId !== id) {
      setDragOverId(id);
    }
  };

  const handleDragLeave = (id: string) => {
    if (dragOverId === id) {
      setDragOverId(null);
    }
  };

  const handleDrop = async (targetId: string, event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const sourceId = draggingId ?? event.dataTransfer.getData("text/plain");
    setDraggingId(null);
    setDragOverId(null);
    if (!sourceId || sourceId === targetId) {
      return;
    }
    const fromIndex = projects.findIndex((p) => p.id === sourceId);
    const toIndex = projects.findIndex((p) => p.id === targetId);
    await applyReorder(fromIndex, toIndex);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverId(null);
  };

  const moveProjectByOffset = async (id: string, delta: -1 | 1) => {
    const index = projects.findIndex((p) => p.id === id);
    await applyReorder(index, index + delta);
  };

  return {
    projects,
    isLoading,
    isDrawerOpen,
    editingId,
    form,
    isSaving,
    isUploadingCover,
    isUploadingGallery,
    pendingImageEdit,
    deleteTarget,
    isDeleting,
    draggingId,
    dragOverId,
    feedback,
    openCreate,
    openEdit,
    closeDrawer,
    updateField,
    uploadCover,
    uploadGalleryItem,
    openCoverEditor,
    openGalleryEditor,
    closeImageEditor,
    confirmImageEdit,
    updateGalleryCaption,
    removeGalleryItem,
    saveProject,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleDragEnd,
    moveProjectByOffset,
    requestDelete: (project: ProjectSummary) => setDeleteTarget(project),
    cancelDelete: () => setDeleteTarget(null),
    confirmDelete,
    dismissFeedback: () => setFeedback(null),
  };
}
