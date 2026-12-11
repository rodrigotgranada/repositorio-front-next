"use client";

import { useState, type FormEvent } from "react";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { updateAdminAccountPassword } from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export function useAdminPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (newPassword.trim().length < 8) {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.password.tooShortError });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.password.mismatchError });
      return;
    }

    setIsUpdating(true);
    try {
      await updateAdminAccountPassword(newPassword);
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.profile.password.successMessage });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.profile.password.errorMessage });
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    newPassword,
    confirmPassword,
    isUpdating,
    feedback,
    setNewPassword,
    setConfirmPassword,
    handleSubmit,
    dismissFeedback: () => setFeedback(null),
  };
}
