"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type { AdminAppSettings, UpdateAdminSettingsPayload } from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  fetchAdminExperiences,
  fetchAdminMessages,
  fetchAdminProjects,
  fetchAdminSettings,
  testAdminEmailDelivery,
  triggerAdminRevalidation,
  updateAdminSettings,
} from "../services/admin.service";

export type BooleanSettingKey =
  | "emailEnabled"
  | "projectsEnabled"
  | "aboutEnabled"
  | "experiencesEnabled"
  | "contactEnabled"
  | "adminLinkEnabled";

export type TextSettingKey =
  | "emailFrom"
  | "emailTo"
  | "firebaseBucket"
  | "firebaseFolder"
  | "storagePublicBaseUrl";

export interface OverviewMetrics {
  projectsCount: number;
  experiencesCount: number;
  messagesCount: number;
}

export interface FeedbackNotice {
  type: "success" | "error";
  message: string;
}

function toPayload(settings: AdminAppSettings): UpdateAdminSettingsPayload {
  return {
    emailEnabled: settings.emailEnabled,
    emailFrom: settings.emailFrom,
    emailTo: settings.emailTo ?? "",
    storageProvider: settings.storageProvider,
    firebaseBucket: settings.firebaseBucket ?? "",
    firebaseFolder: settings.firebaseFolder,
    storagePublicBaseUrl: settings.storagePublicBaseUrl,
    projectsEnabled: settings.projectsEnabled,
    aboutEnabled: settings.aboutEnabled,
    experiencesEnabled: settings.experiencesEnabled,
    contactEnabled: settings.contactEnabled,
    adminLinkEnabled: settings.adminLinkEnabled,
  };
}

export function useAdminOverview() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRevalidating, setIsRevalidating] = useState(false);
  const [isTestingEmail, setIsTestingEmail] = useState(false);
  const [isOperationalEditable, setIsOperationalEditable] = useState(false);
  const [settingsForm, setSettingsForm] = useState<UpdateAdminSettingsPayload | null>(null);
  const [metrics, setMetrics] = useState<OverviewMetrics>({
    projectsCount: 0,
    experiencesCount: 0,
    messagesCount: 0,
  });
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  useEffect(() => {
    if (!accessToken) {
      return;
    }
    let active = true;
    Promise.all([
      fetchAdminSettings(),
      fetchAdminProjects(),
      fetchAdminExperiences(),
      fetchAdminMessages(0, 1),
    ])
      .then(([settings, projects, experiences, messages]) => {
        if (!active) {
          return;
        }
        setSettingsForm(toPayload(settings));
        setMetrics({
          projectsCount: projects.length,
          experiencesCount: experiences.length,
          messagesCount: messages.totalElements,
        });
      })
      .catch(() => {
        if (active) {
          setFeedback({ type: "error", message: ADMIN_CONSTANTS.overview.saveSettingsError });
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

  const toggleFlag = (key: BooleanSettingKey, checked: boolean) => {
    setSettingsForm((prev) => (prev ? { ...prev, [key]: checked } : prev));
  };

  const updateTextField = (key: TextSettingKey, value: string) => {
    setSettingsForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const updateStorageProvider = (provider: "local" | "firebase") => {
    setSettingsForm((prev) => (prev ? { ...prev, storageProvider: provider } : prev));
  };

  const saveSettings = async () => {
    if (!settingsForm) {
      return;
    }
    setIsSaving(true);
    setFeedback(null);
    try {
      const updated = await updateAdminSettings({
        ...settingsForm,
        emailTo: settingsForm.emailTo?.trim() || null,
        firebaseBucket: settingsForm.firebaseBucket?.trim() || null,
      });
      setSettingsForm(toPayload(updated));
      await triggerAdminRevalidation(accessToken);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.overview.saveSettingsSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.overview.saveSettingsError });
    } finally {
      setIsSaving(false);
    }
  };

  const revalidateCache = async () => {
    setIsRevalidating(true);
    setFeedback(null);
    try {
      const ok = await triggerAdminRevalidation(accessToken);
      setFeedback({
        type: ok ? "success" : "error",
        message: ok
          ? ADMIN_CONSTANTS.overview.revalidateSuccess
          : ADMIN_CONSTANTS.overview.revalidateError,
      });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.overview.revalidateError });
    } finally {
      setIsRevalidating(false);
    }
  };

  const testEmailDelivery = async () => {
    setIsTestingEmail(true);
    setFeedback(null);
    try {
      const result = await testAdminEmailDelivery();
      setFeedback({
        type: result.status === "SENT" ? "success" : "error",
        message: result.detail,
      });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.overview.testEmailFallbackError });
    } finally {
      setIsTestingEmail(false);
    }
  };

  return {
    isLoading,
    isSaving,
    isRevalidating,
    isTestingEmail,
    isOperationalEditable,
    settingsForm,
    metrics,
    feedback,
    toggleOperationalEdit: (checked: boolean) => setIsOperationalEditable(checked),
    toggleFlag,
    updateTextField,
    updateStorageProvider,
    saveSettings,
    revalidateCache,
    testEmailDelivery,
    dismissFeedback: () => setFeedback(null),
  };
}
