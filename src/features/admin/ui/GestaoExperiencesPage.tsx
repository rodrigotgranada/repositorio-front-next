"use client";

import React from "react";
import { Plus } from "lucide-react";
import { Badge, Button, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { ConfirmModal, EmptyState, LoadingState, Toast } from "@/shared/ui/molecules";
import { formatPeriodPtBr } from "@/shared/utils/date";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminExperiences } from "../hooks/useAdminExperiences";
import { ExperienceDrawerForm } from "./ExperienceDrawerForm";
import { GestaoShell } from "./GestaoShell";

export function GestaoExperiencesPage() {
  const vm = useAdminExperiences();

  return (
    <GestaoShell
      currentPath="/gestao/experiencias"
      title={ADMIN_CONSTANTS.experiences.title}
      subtitle={ADMIN_CONSTANTS.experiences.subtitle}
      action={
        <Button variant="primary" size="sm" leftIcon={<Plus size={16} />} onClick={vm.openCreate}>
          {ADMIN_CONSTANTS.experiences.newButton}
        </Button>
      }
    >
      {vm.feedback ? (
        <Toast message={vm.feedback.message} type={vm.feedback.type} onDismiss={vm.dismissFeedback} />
      ) : null}

      {vm.isLoading ? (
        <LoadingState />
      ) : vm.experiences.length === 0 ? (
        <EmptyState
          title={ADMIN_CONSTANTS.experiences.emptyTitle}
          description={ADMIN_CONSTANTS.experiences.emptyDescription}
        />
      ) : (
        <LayoutContainer layout="stack" gap="sm">
          {vm.experiences.map((item) => (
            <LayoutContainer key={item.id} layout="card" padding="md" gap="sm">
              <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
                <LayoutContainer layout="stack" gap="xs" grow>
                  <LayoutContainer layout="row-wrap" align="center" gap="xs">
                    <Title as="h3" size="md">
                      {item.title}
                    </Title>
                    <Badge tone="primary">{item.type}</Badge>
                  </LayoutContainer>
                  <Text size="sm" tone="secondary">
                    {item.organization} — {formatPeriodPtBr(item.startDate, item.endDate, item.current)}
                  </Text>
                </LayoutContainer>

                <LayoutContainer layout="row" align="center" gap="xs">
                  <Button variant="secondary" size="sm" onClick={() => vm.openEdit(item)}>
                    {ADMIN_CONSTANTS.experiences.editButton}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => vm.requestDelete(item)}>
                    {ADMIN_CONSTANTS.experiences.deleteButton}
                  </Button>
                </LayoutContainer>
              </LayoutContainer>
            </LayoutContainer>
          ))}
        </LayoutContainer>
      )}

      <ExperienceDrawerForm
        isOpen={vm.isDrawerOpen}
        editingId={vm.editingId}
        form={vm.form}
        isSaving={vm.isSaving}
        onClose={vm.closeDrawer}
        onUpdate={vm.updateField}
        onSave={vm.saveExperience}
      />

      <ConfirmModal
        isOpen={Boolean(vm.deleteTarget)}
        title={ADMIN_CONSTANTS.experiences.deleteModalTitle}
        description={ADMIN_CONSTANTS.experiences.deleteModalDescription}
        isLoading={vm.isDeleting}
        onConfirm={vm.confirmDelete}
        onCancel={vm.cancelDelete}
      />
    </GestaoShell>
  );
}
