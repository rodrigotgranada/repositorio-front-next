"use client";

import { useCallback, useEffect, useState } from "react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type {
  AvailabilityStatus,
  ProfileStackItem,
  PublicProfile,
  UpsertProfilePayload,
} from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminProfile,
  triggerAdminRevalidation,
  upsertAdminProfile,
} from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export interface ProfileFormState {
  fullName: string;
  headline: string;
  pitch: string;
  bio: string;
  location: string;
  availabilityStatus: AvailabilityStatus;
  contactEmail: string;
  githubUrl: string;
  linkedinUrl: string;
  whatsappUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  avatarUrl: string;
  resumePdfUrl: string;
  stacks: ProfileStackItem[];
}

const EMPTY_PROFILE: ProfileFormState = {
  fullName: "",
  headline: "",
  pitch: "",
  bio: "",
  location: "",
  availabilityStatus: "OPEN_TO_WORK",
  contactEmail: "",
  githubUrl: "",
  linkedinUrl: "",
  whatsappUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  avatarUrl: "",
  resumePdfUrl: "",
  stacks: [],
};

function toPayload(form: ProfileFormState): UpsertProfilePayload {
  return {
    fullName: form.fullName,
    headline: form.headline,
    pitch: form.pitch,
    bio: form.bio,
    location: form.location.trim() || null,
    availabilityStatus: form.availabilityStatus,
    contactEmail: form.contactEmail,
    githubUrl: form.githubUrl.trim() || null,
    linkedinUrl: form.linkedinUrl.trim() || null,
    whatsappUrl: form.whatsappUrl.trim() || null,
    instagramUrl: form.instagramUrl.trim() || null,
    twitterUrl: form.twitterUrl.trim() || null,
    avatarUrl: form.avatarUrl.trim() || null,
    resumePdfUrl: form.resumePdfUrl.trim() || null,
    stacks: form.stacks
      .filter((s) => s.category.trim() && s.name.trim())
      .map((s, idx) => ({ category: s.category.trim(), name: s.name.trim(), displayOrder: idx })),
  };
}

function textOrEmpty(value: string | null | undefined): string {
  return value ?? "";
}

function toFormState(profile: PublicProfile): ProfileFormState {
  return {
    fullName: profile.fullName,
    headline: profile.headline,
    pitch: profile.pitch,
    bio: profile.bio,
    location: textOrEmpty(profile.location),
    availabilityStatus: profile.availabilityStatus,
    contactEmail: profile.contactEmail,
    githubUrl: textOrEmpty(profile.githubUrl),
    linkedinUrl: textOrEmpty(profile.linkedinUrl),
    whatsappUrl: textOrEmpty(profile.whatsappUrl),
    instagramUrl: textOrEmpty(profile.instagramUrl),
    twitterUrl: textOrEmpty(profile.twitterUrl),
    avatarUrl: textOrEmpty(profile.avatarUrl),
    resumePdfUrl: textOrEmpty(profile.resumePdfUrl),
    stacks: profile.stacks ?? [],
  };
}

export function useAdminProfile() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [form, setForm] = useState<ProfileFormState>(EMPTY_PROFILE);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [pendingAvatarFile, setPendingAvatarFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  const loadProfile = useCallback(async () => {
    try {
      const profile = await fetchAdminProfile();
      if (profile) {
        setForm(toFormState(profile));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (accessToken) {
      void loadProfile();
    }
  }, [accessToken, loadProfile]);

  const updateField = <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addStack = () => {
    setForm((prev) => ({
      ...prev,
      stacks: [...prev.stacks, { category: "", name: "", displayOrder: prev.stacks.length }],
    }));
  };

  const updateStack = (index: number, field: "category" | "name", value: string) => {
    setForm((prev) => ({
      ...prev,
      stacks: prev.stacks.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)),
    }));
  };

  const removeStack = (index: number) => {
    setForm((prev) => ({
      ...prev,
      stacks: prev.stacks.filter((_, idx) => idx !== index),
    }));
  };

  const uploadAvatar = async (file: File) => {
    setIsUploadingAvatar(true);
    setFeedback(null);
    try {
      const uploaded = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, avatarUrl: uploaded.url }));
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.profile.uploadSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.uploadError });
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const uploadResumePdf = async (file: File) => {
    setIsUploadingResume(true);
    setFeedback(null);
    try {
      const uploaded = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, resumePdfUrl: uploaded.url }));
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.profile.uploadSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.uploadError });
    } finally {
      setIsUploadingResume(false);
    }
  };

  const saveProfile = async () => {
    if (isUploadingAvatar || isUploadingResume) {
      return;
    }
    setIsSaving(true);
    setFeedback(null);
    try {
      await upsertAdminProfile(toPayload(form));
      await triggerAdminRevalidation(accessToken);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.profile.saveSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.saveError });
    } finally {
      setIsSaving(false);
    }
  };

  const openAvatarEditor = (file: File) => {
    setPendingAvatarFile(file);
  };

  const closeAvatarEditor = () => {
    setPendingAvatarFile(null);
  };

  const confirmAvatarUpload = async (editedFile: File) => {
    setPendingAvatarFile(null);
    await uploadAvatar(editedFile);
  };

  return {
    form,
    isLoading,
    isSaving,
    isUploadingAvatar,
    isUploadingResume,
    pendingAvatarFile,
    feedback,
    updateField,
    addStack,
    updateStack,
    removeStack,
    uploadAvatar,
    openAvatarEditor,
    closeAvatarEditor,
    confirmAvatarUpload,
    uploadResumePdf,
    saveProfile,
    dismissFeedback: () => setFeedback(null),
  };
}
