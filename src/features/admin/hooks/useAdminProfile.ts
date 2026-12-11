"use client";

import { useCallback, useEffect, useState } from "react";
import { uploadMediaFile } from "@/shared/services/media-upload.service";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type {
  AvailabilityStatus,
  ProfileSocialLink,
  ProfileStackItem,
  PublicProfile,
  SocialNetwork,
  UpsertProfilePayload,
} from "@/shared/types";
import { legacyProfileToEditableLinks } from "@/shared/utils/social-links";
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
  avatarUrl: string;
  resumePdfUrl: string;
  stacks: ProfileStackItem[];
  socialLinks: ProfileSocialLink[];
}

const EMPTY_PROFILE: ProfileFormState = {
  fullName: "",
  headline: "",
  pitch: "",
  bio: "",
  location: "",
  availabilityStatus: "OPEN_TO_WORK",
  contactEmail: "",
  avatarUrl: "",
  resumePdfUrl: "",
  stacks: [],
  socialLinks: [],
};

function textOrEmpty(value: string | null | undefined): string {
  return value ?? "";
}

function resolveEditableSocialLinks(profile: PublicProfile): ProfileSocialLink[] {
  if (profile.socialLinks && profile.socialLinks.length > 0) {
    return profile.socialLinks;
  }
  return legacyProfileToEditableLinks(profile);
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
    avatarUrl: textOrEmpty(profile.avatarUrl),
    resumePdfUrl: textOrEmpty(profile.resumePdfUrl),
    stacks: profile.stacks ?? [],
    socialLinks: resolveEditableSocialLinks(profile),
  };
}

function toPayload(form: ProfileFormState): UpsertProfilePayload {
  return {
    fullName: form.fullName,
    headline: form.headline,
    pitch: form.pitch,
    bio: form.bio,
    location: form.location.trim() || null,
    availabilityStatus: form.availabilityStatus,
    contactEmail: form.contactEmail,
    githubUrl: null,
    linkedinUrl: null,
    whatsappUrl: null,
    instagramUrl: null,
    twitterUrl: null,
    avatarUrl: form.avatarUrl.trim() || null,
    resumePdfUrl: form.resumePdfUrl.trim() || null,
    stacks: form.stacks
      .filter((s) => s.category.trim() && s.name.trim())
      .map((s, idx) => ({ category: s.category.trim(), name: s.name.trim(), displayOrder: idx })),
    socialLinks: form.socialLinks
      .filter((l) => l.handle.trim())
      .map((l, idx) => ({ network: l.network, handle: l.handle.trim(), displayOrder: idx })),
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

  const addSocialLink = () => {
    setForm((prev) => ({
      ...prev,
      socialLinks: [
        ...prev.socialLinks,
        { network: "INSTAGRAM", handle: "", displayOrder: prev.socialLinks.length },
      ],
    }));
  };

  const updateSocialLink = (
    index: number,
    field: "network" | "handle",
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((item, idx) => {
        if (idx !== index) {
          return item;
        }
        return field === "network"
          ? { ...item, network: value as SocialNetwork }
          : { ...item, handle: value };
      }),
    }));
  };

  const removeSocialLink = (index: number) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, idx) => idx !== index),
    }));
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

  return {
    form,
    isLoading,
    isSaving,
    isUploadingAvatar,
    isUploadingResume,
    pendingAvatarFile,
    feedback,
    updateField,
    addSocialLink,
    updateSocialLink,
    removeSocialLink,
    addStack,
    updateStack,
    removeStack,
    uploadAvatar,
    openAvatarEditor: (file: File) => setPendingAvatarFile(file),
    closeAvatarEditor: () => setPendingAvatarFile(null),
    confirmAvatarUpload: async (editedFile: File) => {
      setPendingAvatarFile(null);
      await uploadAvatar(editedFile);
    },
    uploadResumePdf,
    saveProfile,
    dismissFeedback: () => setFeedback(null),
  };
}
