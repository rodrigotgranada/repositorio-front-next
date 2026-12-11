"use client";

import React from "react";
import type { AdminContactMessage } from "@/shared/types";
import { Badge, type BadgeTone, Button, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { ConfirmModal, EmptyState, LoadingState, Toast } from "@/shared/ui/molecules";
import { formatUtcDatePtBr } from "@/shared/utils/date";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminMessages } from "../hooks/useAdminMessages";
import { GestaoShell } from "./GestaoShell";

const EMAIL_STATUS_MAP: Record<string, { label: string; tone: BadgeTone }> = {
  SENT: { label: ADMIN_CONSTANTS.messages.emailStatusLabels.SENT, tone: "success" },
  SKIPPED: { label: ADMIN_CONSTANTS.messages.emailStatusLabels.SKIPPED, tone: "warning" },
  FAILED: { label: ADMIN_CONSTANTS.messages.emailStatusLabels.FAILED, tone: "danger" },
  PENDING: { label: ADMIN_CONSTANTS.messages.emailStatusLabels.PENDING, tone: "neutral" },
};

function MessageCard({
  item,
  onMarkRead,
  onDelete,
}: {
  item: AdminContactMessage;
  onMarkRead: (id: string) => void;
  onDelete: (item: AdminContactMessage) => void;
}) {
  const emailBadge = EMAIL_STATUS_MAP[item.emailNotificationStatus] ?? {
    label: item.emailNotificationStatus,
    tone: "neutral" as BadgeTone,
  };

  return (
    <LayoutContainer layout="card" padding="md" gap="sm">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
        <LayoutContainer layout="row-wrap" align="center" gap="xs">
          <Badge tone={item.read ? "neutral" : "primary"}>
            {item.read ? ADMIN_CONSTANTS.messages.readBadge : ADMIN_CONSTANTS.messages.unreadBadge}
          </Badge>
          <Badge tone={emailBadge.tone}>{emailBadge.label}</Badge>
        </LayoutContainer>
        <Text as="span" size="xs" tone="secondary">
          {formatUtcDatePtBr(item.createdAt)}
        </Text>
      </LayoutContainer>

      <Title as="h3" size="md">
        {item.subject}
      </Title>
      <Text size="xs" weight="medium" tone="secondary">
        {`${item.senderName} (${item.senderEmail})`}
      </Text>
      <Text size="sm" tone="primary">
        {item.message}
      </Text>

      <LayoutContainer layout="row-wrap" align="center" gap="xs">
        {!item.read ? (
          <Button variant="secondary" size="sm" onClick={() => onMarkRead(item.id)}>
            {ADMIN_CONSTANTS.messages.markReadButton}
          </Button>
        ) : null}
        <Button variant="danger" size="sm" onClick={() => onDelete(item)}>
          {ADMIN_CONSTANTS.messages.deleteButton}
        </Button>
      </LayoutContainer>
    </LayoutContainer>
  );
}

export function GestaoMessagesPage() {
  const vm = useAdminMessages();

  return (
    <GestaoShell
      currentPath="/gestao/mensagens"
      title={ADMIN_CONSTANTS.messages.title}
      subtitle={ADMIN_CONSTANTS.messages.subtitle}
    >
      {vm.feedback ? (
        <Toast message={vm.feedback.message} type={vm.feedback.type} onDismiss={vm.dismissFeedback} />
      ) : null}

      {vm.isLoading ? (
        <LoadingState />
      ) : vm.messages.length === 0 ? (
        <EmptyState
          title={ADMIN_CONSTANTS.messages.emptyTitle}
          description={ADMIN_CONSTANTS.messages.emptyDescription}
        />
      ) : (
        <LayoutContainer layout="stack" gap="sm">
          {vm.messages.map((item) => (
            <MessageCard
              key={item.id}
              item={item}
              onMarkRead={vm.markAsRead}
              onDelete={vm.requestDelete}
            />
          ))}
        </LayoutContainer>
      )}

      <ConfirmModal
        isOpen={Boolean(vm.deleteTarget)}
        title={ADMIN_CONSTANTS.messages.deleteModalTitle}
        description={ADMIN_CONSTANTS.messages.deleteModalDescription}
        isLoading={vm.isDeleting}
        onConfirm={vm.confirmDelete}
        onCancel={vm.cancelDelete}
      />
    </GestaoShell>
  );
}
