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
  UpdateProfileBasicPayload,
  UpdateProfileChannelsPayload,
  UpdateProfileMediaPayload,
  UpdateProfileStacksPayload,
} from "@/shared/types";
import { legacyProfileToEditableLinks } from "@/shared/utils/social-links";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminProfile,
  triggerAdminRevalidation,
  updateAdminProfileBasic,
  updateAdminProfileChannels,
  updateAdminProfileMedia,
  updateAdminProfileStacks,
} from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export type ProfileSectionKey = "basic" | "channels" | "media" | "stacks";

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

function toBasicPayload(form: ProfileFormState): UpdateProfileBasicPayload {
  return {
    fullName: form.fullName,
    headline: form.headline,
    pitch: form.pitch,
    bio: form.bio,
    location: form.location.trim() || null,
    availabilityStatus: form.availabilityStatus,
  };
}

function toChannelsPayload(form: ProfileFormState): UpdateProfileChannelsPayload {
  return {
    contactEmail: form.contactEmail,
    socialLinks: form.socialLinks
      .filter((l) => l.handle.trim())
      .map((l, idx) => ({ network: l.network, handle: l.handle.trim(), displayOrder: idx })),
  };
}

function toMediaPayload(form: ProfileFormState): UpdateProfileMediaPayload {
  return {
    avatarUrl: form.avatarUrl.trim() || null,
    resumePdfUrl: form.resumePdfUrl.trim() || null,
  };
}

function toStacksPayload(form: ProfileFormState): UpdateProfileStacksPayload {
  return {
    stacks: form.stacks
      .filter((s) => s.category.trim() && s.name.trim())
      .map((s, idx) => ({ category: s.category.trim(), name: s.name.trim(), displayOrder: idx })),
  };
}

export function useAdminProfile() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [form, setForm] = useState<ProfileFormState>(EMPTY_PROFILE);
  const [isLoading, setIsLoading] = useState(true);
  const [savingSection, setSavingSection] = useState<ProfileSectionKey | null>(null);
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

  const updateSocialLink = (index: number, field: "network" | "handle", value: string) => {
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

  const runSectionSave = async (
    section: ProfileSectionKey,
    successMessage: string,
    executor: () => Promise<Partial<ProfileFormState>>
  ) => {
    if (isUploadingAvatar || isUploadingResume || savingSection !== null) {
      return;
    }
    setSavingSection(section);
    setFeedback(null);
    try {
      const patch = await executor();
      setForm((prev) => ({ ...prev, ...patch }));
      await triggerAdminRevalidation(accessToken);
      setFeedback({ type: "success", message: successMessage });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.saveError });
    } finally {
      setSavingSection(null);
    }
  };

  const saveBasicInfo = () =>
    runSectionSave("basic", ADMIN_CONSTANTS.profile.saveBasicSuccess, async () => {
      const updated = await updateAdminProfileBasic(toBasicPayload(form));
      return {
        fullName: updated.fullName,
        headline: updated.headline,
        pitch: updated.pitch,
        bio: updated.bio,
        location: textOrEmpty(updated.location),
        availabilityStatus: updated.availabilityStatus,
      };
    });

  const saveChannels = () =>
    runSectionSave("channels", ADMIN_CONSTANTS.profile.saveChannelsSuccess, async () => {
      const updated = await updateAdminProfileChannels(toChannelsPayload(form));
      return {
        contactEmail: updated.contactEmail,
        socialLinks: resolveEditableSocialLinks(updated),
      };
    });

  const saveMedia = () =>
    runSectionSave("media", ADMIN_CONSTANTS.profile.saveMediaSuccess, async () => {
      const updated = await updateAdminProfileMedia(toMediaPayload(form));
      return {
        avatarUrl: textOrEmpty(updated.avatarUrl),
        resumePdfUrl: textOrEmpty(updated.resumePdfUrl),
      };
    });

  const saveStacks = () =>
    runSectionSave("stacks", ADMIN_CONSTANTS.profile.saveStacksSuccess, async () => {
      const updated = await updateAdminProfileStacks(toStacksPayload(form));
      return { stacks: updated.stacks ?? [] };
    });

  return {
    form,
    isLoading,
    savingSection,
    isSaving: savingSection !== null,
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
    saveBasicInfo,
    saveChannels,
    saveMedia,
    saveStacks,
    dismissFeedback: () => setFeedback(null),
  };
}
