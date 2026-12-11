"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type {
  ExperienceType,
  PublicExperience,
  UpsertExperiencePayload,
} from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  createAdminExperience,
  deleteAdminExperience,
  fetchAdminExperiences,
  triggerAdminRevalidation,
  updateAdminExperience,
} from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export interface ExperienceFormState {
  title: string;
  organization: string;
  type: ExperienceType;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string;
  displayOrder: number;
}

const EMPTY_FORM: ExperienceFormState = {
  title: "",
  organization: "",
  type: "WORK",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  highlights: "",
  displayOrder: 0,
};

function toDateInputValue(iso: string | null | undefined): string {
  if (!iso) {
    return "";
  }
  return iso.slice(0, 10);
}

function toUtcInstant(dateInput: string): string {
  return `${dateInput.trim()}T00:00:00Z`;
}

function entityToForm(item: PublicExperience): ExperienceFormState {
  return {
    title: item.title,
    organization: item.organization,
    type: item.type,
    location: item.location ?? "",
    startDate: toDateInputValue(item.startDate),
    endDate: toDateInputValue(item.endDate),
    current: item.current,
    description: item.description,
    highlights: item.highlights ?? "",
    displayOrder: item.displayOrder,
  };
}

function toPayload(form: ExperienceFormState): UpsertExperiencePayload {
  return {
    title: form.title,
    organization: form.organization,
    type: form.type,
    location: form.location.trim() || null,
    startDate: toUtcInstant(form.startDate),
    endDate: form.current || !form.endDate.trim() ? null : toUtcInstant(form.endDate),
    current: form.current,
    description: form.description,
    highlights: form.highlights.trim() || null,
    displayOrder: Number.isFinite(form.displayOrder) ? form.displayOrder : 0,
  };
}

export function useAdminExperiences() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [experiences, setExperiences] = useState<PublicExperience[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExperienceFormState>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PublicExperience | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  const loadExperiences = useCallback(async () => {
    try {
      setExperiences(await fetchAdminExperiences());
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.experiences.loadError });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!accessToken) {
      return;
    }
    let active = true;
    fetchAdminExperiences()
      .then((items) => {
        if (active) {
          setExperiences(items);
        }
      })
      .catch(() => {
        if (active) {
          setFeedback({ type: "error", message: ADMIN_CONSTANTS.experiences.loadError });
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
    setForm(EMPTY_FORM);
    setIsDrawerOpen(true);
  };

  const openEdit = (item: PublicExperience) => {
    setEditingId(item.id);
    setForm(entityToForm(item));
    setIsDrawerOpen(true);
  };

  const updateField = <K extends keyof ExperienceFormState>(
    key: K,
    value: ExperienceFormState[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "current" && value === true ? { endDate: "" } : {}),
    }));
  };

  const saveExperience = async () => {
    setIsSaving(true);
    setFeedback(null);
    try {
      const payload = toPayload(form);
      if (editingId) {
        await updateAdminExperience(editingId, payload);
      } else {
        await createAdminExperience(payload);
      }
      await loadExperiences();
      await triggerAdminRevalidation(accessToken);
      setIsDrawerOpen(false);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.experiences.saveSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.experiences.saveError });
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
      await deleteAdminExperience(deleteTarget.id);
      await loadExperiences();
      await triggerAdminRevalidation(accessToken);
      setDeleteTarget(null);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.experiences.deleteSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.experiences.loadError });
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    experiences,
    isLoading,
    isDrawerOpen,
    editingId,
    form,
    isSaving,
    deleteTarget,
    isDeleting,
    feedback,
    openCreate,
    openEdit,
    closeDrawer: () => setIsDrawerOpen(false),
    updateField,
    saveExperience,
    requestDelete: (item: PublicExperience) => setDeleteTarget(item),
    cancelDelete: () => setDeleteTarget(null),
    confirmDelete,
    dismissFeedback: () => setFeedback(null),
  };
}
