"use client";

import React from "react";
import type { ProjectStatus } from "@/shared/types";
import {
  Button,
  Drawer,
  FileTriggerButton,
  Input,
  LayoutContainer,
  Select,
  Switch,
  Text,
  Textarea,
} from "@/shared/ui/atoms";
import { FormField, SafeImage } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import type { ProjectFormState } from "../hooks/useAdminProjects";

export interface ProjectDrawerFormProps {
  isOpen: boolean;
  editingId: string | null;
  form: ProjectFormState;
  isSaving: boolean;
  isUploadingCover: boolean;
  isUploadingGallery: boolean;
  onClose: () => void;
  onUpdate: <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) => void;
  onUploadCover: (file: File) => void;
  onUploadGallery: (file: File) => void;
  onUpdateCaption: (index: number, caption: string) => void;
  onRemoveGalleryItem: (index: number) => void;
  onSave: () => void;
}

function ProjectSwitchesSection({
  form,
  onUpdate,
}: {
  form: ProjectFormState;
  onUpdate: <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) => void;
}) {
  return (
    <LayoutContainer layout="stack" gap="sm">
      <LayoutContainer layout="row" align="center" justify="between" gap="sm">
        <Text size="sm">{ADMIN_CONSTANTS.projects.fields.published}</Text>
        <Switch
          label={ADMIN_CONSTANTS.projects.fields.published}
          checked={form.published}
          onCheckedChange={(v) => onUpdate("published", v)}
        />
      </LayoutContainer>

      <LayoutContainer layout="row" align="center" justify="between" gap="sm">
        <Text size="sm">{ADMIN_CONSTANTS.projects.fields.featured}</Text>
        <Switch
          label={ADMIN_CONSTANTS.projects.fields.featured}
          checked={form.featured}
          onCheckedChange={(v) => onUpdate("featured", v)}
        />
      </LayoutContainer>

      <LayoutContainer layout="row" align="center" justify="between" gap="sm">
        <Text size="sm">{ADMIN_CONSTANTS.projects.fields.repositoryPrivate}</Text>
        <Switch
          label={ADMIN_CONSTANTS.projects.fields.repositoryPrivate}
          checked={form.repositoryPrivate}
          onCheckedChange={(v) => onUpdate("repositoryPrivate", v)}
        />
      </LayoutContainer>
    </LayoutContainer>
  );
}

function ProjectMediaSection({
  form,
  isUploadingCover,
  isUploadingGallery,
  onUploadCover,
  onUploadGallery,
  onUpdateCaption,
  onRemoveGalleryItem,
}: Pick<
  ProjectDrawerFormProps,
  | "form"
  | "isUploadingCover"
  | "isUploadingGallery"
  | "onUploadCover"
  | "onUploadGallery"
  | "onUpdateCaption"
  | "onRemoveGalleryItem"
>) {
  return (
    <LayoutContainer layout="stack" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <FileTriggerButton
          label={
            isUploadingCover
              ? ADMIN_CONSTANTS.projects.uploadingCover
              : ADMIN_CONSTANTS.projects.uploadCoverButton
          }
          accept="image/png,image/jpeg,image/webp"
          isLoading={isUploadingCover}
          disabled={isUploadingCover}
          onFileSelected={onUploadCover}
        />
        {form.coverImageUrl ? (
          <SafeImage
            src={form.coverImageUrl}
            alt={ADMIN_CONSTANTS.projects.fields.coverPreviewAlt}
            width={400}
            height={225}
          />
        ) : null}
      </LayoutContainer>

      <LayoutContainer layout="stack" gap="sm">
        <FileTriggerButton
          label={
            isUploadingGallery
              ? ADMIN_CONSTANTS.projects.uploadingGallery
              : ADMIN_CONSTANTS.projects.uploadGalleryButton
          }
          accept="image/png,image/jpeg,image/webp"
          isLoading={isUploadingGallery}
          disabled={isUploadingGallery}
          onFileSelected={onUploadGallery}
        />

        {form.gallery.map((item, index) => (
          <LayoutContainer key={`${item.imageUrl}-${index}`} layout="surface" padding="sm" gap="xs">
            <SafeImage src={item.imageUrl} alt={item.caption || form.title || "Galeria"} width={320} height={180} />
            <Input
              value={item.caption ?? ""}
              placeholder={ADMIN_CONSTANTS.projects.fields.captionPlaceholder}
              onChange={(e) => onUpdateCaption(index, e.target.value)}
            />
            <Button variant="danger" size="sm" onClick={() => onRemoveGalleryItem(index)}>
              {ADMIN_CONSTANTS.projects.removeGalleryItem}
            </Button>
          </LayoutContainer>
        ))}
      </LayoutContainer>
    </LayoutContainer>
  );
}

export function ProjectDrawerForm(props: ProjectDrawerFormProps) {
  const busy = props.isSaving || props.isUploadingCover || props.isUploadingGallery;

  return (
    <Drawer
      isOpen={props.isOpen}
      onClose={props.onClose}
      title={props.editingId ? ADMIN_CONSTANTS.projects.editButton : ADMIN_CONSTANTS.projects.newButton}
      footer={
        <>
          <Button variant="secondary" disabled={props.isSaving} onClick={props.onClose}>
            {ADMIN_CONSTANTS.projects.cancelButton}
          </Button>
          <Button variant="primary" isLoading={props.isSaving} disabled={busy} onClick={props.onSave}>
            {ADMIN_CONSTANTS.projects.saveButton}
          </Button>
        </>
      }
    >
      <LayoutContainer layout="stack" gap="md">
        <FormField label={ADMIN_CONSTANTS.projects.fields.title} required>
          <Input value={props.form.title} onChange={(e) => props.onUpdate("title", e.target.value)} />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.slug}>
          <Input value={props.form.slug} onChange={(e) => props.onUpdate("slug", e.target.value)} />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.summary} required>
          <Textarea rows={2} value={props.form.summary} onChange={(e) => props.onUpdate("summary", e.target.value)} />
        </FormField>

        <LayoutContainer layout="grid-2" gap="sm">
          <FormField label={ADMIN_CONSTANTS.projects.fields.status}>
            <Select
              options={[...ADMIN_CONSTANTS.projects.statusOptions]}
              value={props.form.status}
              onChange={(e) => props.onUpdate("status", e.target.value as ProjectStatus)}
            />
          </FormField>
          <FormField label={ADMIN_CONSTANTS.projects.fields.displayOrder}>
            <Input
              type="number"
              value={String(props.form.displayOrder)}
              onChange={(e) => props.onUpdate("displayOrder", Number(e.target.value) || 0)}
            />
          </FormField>
        </LayoutContainer>

        <FormField label={ADMIN_CONSTANTS.projects.fields.tags}>
          <Input value={props.form.tagsText} onChange={(e) => props.onUpdate("tagsText", e.target.value)} />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.liveUrl}>
          <Input value={props.form.liveUrl} onChange={(e) => props.onUpdate("liveUrl", e.target.value)} />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.repositoryUrl}>
          <Input
            value={props.form.repositoryUrl}
            onChange={(e) => props.onUpdate("repositoryUrl", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.repositoryNote}>
          <Input
            value={props.form.repositoryNote}
            onChange={(e) => props.onUpdate("repositoryNote", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.problemStatement} required>
          <Textarea
            rows={3}
            value={props.form.problemStatement}
            onChange={(e) => props.onUpdate("problemStatement", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.architectureDecisions} required>
          <Textarea
            rows={3}
            value={props.form.architectureDecisions}
            onChange={(e) => props.onUpdate("architectureDecisions", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.projects.fields.tradeOffs} required>
          <Textarea
            rows={3}
            value={props.form.tradeOffs}
            onChange={(e) => props.onUpdate("tradeOffs", e.target.value)}
          />
        </FormField>

        <ProjectSwitchesSection form={props.form} onUpdate={props.onUpdate} />
        <ProjectMediaSection
          form={props.form}
          isUploadingCover={props.isUploadingCover}
          isUploadingGallery={props.isUploadingGallery}
          onUploadCover={props.onUploadCover}
          onUploadGallery={props.onUploadGallery}
          onUpdateCaption={props.onUpdateCaption}
          onRemoveGalleryItem={props.onRemoveGalleryItem}
        />
      </LayoutContainer>
    </Drawer>
  );
}
