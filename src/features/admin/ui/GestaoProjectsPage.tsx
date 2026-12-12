"use client";

import React from "react";
import { ArrowDown, ArrowUp, GripVertical, Plus } from "lucide-react";
import type { ProjectSummary } from "@/shared/types";
import { Badge, Button, LayoutContainer, SortableCard, Text, Title } from "@/shared/ui/atoms";
import { ConfirmModal, EmptyState, ImageEditorModal, LoadingState, TagList, Toast } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProjects } from "../hooks/useAdminProjects";
import { GestaoShell } from "./GestaoShell";
import { ProjectDrawerForm } from "./ProjectDrawerForm";

function SortableProjectCard({
  project,
  index,
  total,
  isDragging,
  isDragOver,
  onEdit,
  onDelete,
  onMoveOffset,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
}: {
  project: ProjectSummary;
  index: number;
  total: number;
  isDragging: boolean;
  isDragOver: boolean;
  onEdit: (id: string) => void;
  onDelete: (project: ProjectSummary) => void;
  onMoveOffset: (id: string, delta: -1 | 1) => void;
  onDragStart: (id: string, event: React.DragEvent<HTMLDivElement>) => void;
  onDragOver: (id: string, event: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave: (id: string) => void;
  onDrop: (id: string, event: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
}) {
  return (
    <SortableCard
      isDragging={isDragging}
      isDragOver={isDragOver}
      onDragStart={(e) => onDragStart(project.id, e)}
      onDragOver={(e) => onDragOver(project.id, e)}
      onDragLeave={() => onDragLeave(project.id)}
      onDrop={(e) => onDrop(project.id, e)}
      onDragEnd={onDragEnd}
    >
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <LayoutContainer layout="row" align="start" gap="sm" grow>
          <LayoutContainer layout="row" align="center" gap="xs">
            <GripVertical size={16} aria-hidden="true" />
            <Badge tone="neutral">{`#${project.displayOrder}`}</Badge>
          </LayoutContainer>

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
        </LayoutContainer>

        <LayoutContainer layout="row-wrap" align="center" gap="xs">
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            disabled={index === 0}
            ariaLabel={`${ADMIN_CONSTANTS.projects.moveUpAria}: ${project.title}`}
            leftIcon={<ArrowUp size={15} />}
            onClick={() => onMoveOffset(project.id, -1)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            disabled={index === total - 1}
            ariaLabel={`${ADMIN_CONSTANTS.projects.moveDownAria}: ${project.title}`}
            leftIcon={<ArrowDown size={15} />}
            onClick={() => onMoveOffset(project.id, 1)}
          />
          <Button variant="secondary" size="sm" onClick={() => onEdit(project.id)}>
            {ADMIN_CONSTANTS.projects.editButton}
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(project)}>
            {ADMIN_CONSTANTS.projects.deleteButton}
          </Button>
        </LayoutContainer>
      </LayoutContainer>
    </SortableCard>
  );
}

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
          <Text size="xs" tone="secondary">
            {ADMIN_CONSTANTS.projects.reorderHint}
          </Text>
          {vm.projects.map((project, index) => (
            <SortableProjectCard
              key={project.id}
              project={project}
              index={index}
              total={vm.projects.length}
              isDragging={vm.draggingId === project.id}
              isDragOver={vm.dragOverId === project.id}
              onEdit={(id) => void vm.openEdit(id)}
              onDelete={vm.requestDelete}
              onMoveOffset={(id, delta) => void vm.moveProjectByOffset(id, delta)}
              onDragStart={vm.handleDragStart}
              onDragOver={vm.handleDragOver}
              onDragLeave={vm.handleDragLeave}
              onDrop={(id, e) => void vm.handleDrop(id, e)}
              onDragEnd={vm.handleDragEnd}
            />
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
