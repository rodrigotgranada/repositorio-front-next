"use client";

import React from "react";
import { Plus } from "lucide-react";
import { Badge, Button, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { ConfirmModal, EmptyState, ImageEditorModal, LoadingState, TagList, Toast } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProjects } from "../hooks/useAdminProjects";
import { GestaoShell } from "./GestaoShell";
import { ProjectDrawerForm } from "./ProjectDrawerForm";

export function GestaoProjectsPage() {
  const vm = useAdminProjects();

  return (
    <GestaoShell
      currentPath="/gestao/projetos"
      title={ADMIN_CONSTANTS.projects.title}
      subtitle={ADMIN_CONSTANTS.projects.subtitle}
      action={
        <Button variant="primary" size="sm" leftIcon={<Plus size={16} />} onClick={vm.openCreate}>
          {ADMIN_CONSTANTS.projects.newButton}
        </Button>
      }
    >
      {vm.feedback ? (
        <Toast message={vm.feedback.message} type={vm.feedback.type} onDismiss={vm.dismissFeedback} />
      ) : null}

      {vm.isLoading ? (
        <LoadingState />
      ) : vm.projects.length === 0 ? (
        <EmptyState
          title={ADMIN_CONSTANTS.projects.emptyTitle}
          description={ADMIN_CONSTANTS.projects.emptyDescription}
        />
      ) : (
        <LayoutContainer layout="stack" gap="sm">
          {vm.projects.map((project) => (
            <LayoutContainer key={project.id} layout="card" padding="md" gap="sm">
              <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
                <LayoutContainer layout="stack" gap="xs" grow>
                  <LayoutContainer layout="row-wrap" align="center" gap="xs">
                    <Title as="h3" size="md">
                      {project.title}
                    </Title>
                    <Badge tone={project.published ? "success" : "neutral"}>{project.status}</Badge>
                    {project.repositoryPrivate ? (
                      <Badge tone="warning">{ADMIN_CONSTANTS.projects.fields.repositoryPrivate}</Badge>
                    ) : null}
                  </LayoutContainer>
                  <Text size="sm" tone="secondary">
                    {project.summary}
                  </Text>
                  <TagList tags={project.tags} maxVisible={5} />
                </LayoutContainer>

                <LayoutContainer layout="row" align="center" gap="xs">
                  <Button variant="secondary" size="sm" onClick={() => void vm.openEdit(project.id)}>
                    {ADMIN_CONSTANTS.projects.editButton}
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => vm.requestDelete(project)}>
                    {ADMIN_CONSTANTS.projects.deleteButton}
                  </Button>
                </LayoutContainer>
              </LayoutContainer>
            </LayoutContainer>
          ))}
        </LayoutContainer>
      )}

      <ProjectDrawerForm
        isOpen={vm.isDrawerOpen}
        editingId={vm.editingId}
        form={vm.form}
        isSaving={vm.isSaving}
        isUploadingCover={vm.isUploadingCover}
        isUploadingGallery={vm.isUploadingGallery}
        onClose={vm.closeDrawer}
        onUpdate={vm.updateField}
        onUploadCover={vm.openCoverEditor}
        onUploadGallery={vm.openGalleryEditor}
        onUpdateCaption={vm.updateGalleryCaption}
        onRemoveGalleryItem={vm.removeGalleryItem}
        onSave={vm.saveProject}
      />

      <ImageEditorModal
        file={vm.pendingImageEdit?.file ?? null}
        defaultMode={vm.pendingImageEdit?.target === "cover" ? "rect-16-9" : "full"}
        onClose={vm.closeImageEditor}
        onConfirm={vm.confirmImageEdit}
      />

      <ConfirmModal
        isOpen={Boolean(vm.deleteTarget)}
        title={ADMIN_CONSTANTS.projects.deleteModalTitle}
        description={ADMIN_CONSTANTS.projects.deleteModalDescription}
        isLoading={vm.isDeleting}
        onConfirm={vm.confirmDelete}
        onCancel={vm.cancelDelete}
      />
    </GestaoShell>
  );
}
