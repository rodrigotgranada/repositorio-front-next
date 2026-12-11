"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import type { AdminContactMessage } from "@/shared/types";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  deleteAdminMessage,
  fetchAdminMessages,
  markAdminMessageRead,
} from "../services/admin.service";
import type { FeedbackNotice } from "./useAdminOverview";

export function useAdminMessages() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [messages, setMessages] = useState<AdminContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<AdminContactMessage | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackNotice | null>(null);

  useEffect(() => {
    if (!accessToken) {
      return;
    }
    let active = true;
    fetchAdminMessages(0, 50)
      .then((response) => {
        if (active) {
          setMessages(response.items);
        }
      })
      .catch(() => {
        if (active) {
          setFeedback({ type: "error", message: ADMIN_CONSTANTS.messages.loadError });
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

  const markAsRead = async (id: string) => {
    setFeedback(null);
    try {
      const updated = await markAdminMessageRead(id);
      setMessages((prev) => prev.map((item) => (item.id === id ? updated : item)));
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.messages.markReadSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.messages.loadError });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return;
    }
    setIsDeleting(true);
    try {
      await deleteAdminMessage(deleteTarget.id);
      setMessages((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      setFeedback({ type: "success", message: ADMIN_CONSTANTS.messages.deleteSuccess });
    } catch {
      setFeedback({ type: "error", message: ADMIN_CONSTANTS.messages.loadError });
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    messages,
    isLoading,
    deleteTarget,
    isDeleting,
    feedback,
    markAsRead,
    requestDelete: (msg: AdminContactMessage) => setDeleteTarget(msg),
    cancelDelete: () => setDeleteTarget(null),
    confirmDelete,
    dismissFeedback: () => setFeedback(null),
  };
}
