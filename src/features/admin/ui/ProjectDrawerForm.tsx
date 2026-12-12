"use client";

import React from "react";
import { Trash2 } from "lucide-react";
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
  Title,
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

function ProjectIdentitySection({
  form,
  onUpdate,
}: {
  form: ProjectFormState;
  onUpdate: <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) => void;
}) {
  return (
    <LayoutContainer layout="surface" padding="md" gap="md">
      <Title as="h4" size="sm">
        {ADMIN_CONSTANTS.projects.sections.identityTitle}
      </Title>

      <LayoutContainer layout="grid-2" gap="sm">
        <FormField label={ADMIN_CONSTANTS.projects.fields.title} required>
          <Input value={form.title} onChange={(e) => onUpdate("title", e.target.value)} />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.projects.fields.slug}>
          <Input value={form.slug} onChange={(e) => onUpdate("slug", e.target.value)} />
        </FormField>
      </LayoutContainer>

      <FormField label={ADMIN_CONSTANTS.projects.fields.summary} required>
        <Textarea rows={2} value={form.summary} onChange={(e) => onUpdate("summary", e.target.value)} />
      </FormField>

      <LayoutContainer layout="grid-3" gap="sm">
        <FormField label={ADMIN_CONSTANTS.projects.fields.status}>
          <Select
            options={[...ADMIN_CONSTANTS.projects.statusOptions]}
            value={form.status}
            onChange={(e) => onUpdate("status", e.target.value as ProjectStatus)}
          />
        </FormField>
        <FormField
          label={ADMIN_CONSTANTS.projects.fields.displayOrder}
          hint={ADMIN_CONSTANTS.projects.fields.orderConflictHint}
        >
          <Input
            type="number"
            value={String(form.displayOrder)}
            onChange={(e) => onUpdate("displayOrder", Number(e.target.value) || 0)}
          />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.projects.fields.tags}>
          <Input value={form.tagsText} onChange={(e) => onUpdate("tagsText", e.target.value)} />
        </FormField>
      </LayoutContainer>

      <LayoutContainer layout="grid-2" gap="sm">
        <FormField label={ADMIN_CONSTANTS.projects.fields.liveUrl}>
          <Input value={form.liveUrl} onChange={(e) => onUpdate("liveUrl", e.target.value)} />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.projects.fields.repositoryUrl}>
          <Input
            value={form.repositoryUrl}
            onChange={(e) => onUpdate("repositoryUrl", e.target.value)}
          />
        </FormField>
      </LayoutContainer>

      <LayoutContainer layout="divider" gap="xs">
        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <Text size="sm" weight="medium">
            {ADMIN_CONSTANTS.projects.fields.published}
          </Text>
          <Switch
            label={ADMIN_CONSTANTS.projects.fields.published}
            checked={form.published}
            onCheckedChange={(v) => onUpdate("published", v)}
          />
        </LayoutContainer>

        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <Text size="sm" weight="medium">
            {ADMIN_CONSTANTS.projects.fields.featured}
          </Text>
          <Switch
            label={ADMIN_CONSTANTS.projects.fields.featured}
            checked={form.featured}
            onCheckedChange={(v) => onUpdate("featured", v)}
          />
        </LayoutContainer>

        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <Text size="sm" weight="medium">
            {ADMIN_CONSTANTS.projects.fields.repositoryPrivate}
          </Text>
          <Switch
            label={ADMIN_CONSTANTS.projects.fields.repositoryPrivate}
            checked={form.repositoryPrivate}
            onCheckedChange={(v) => onUpdate("repositoryPrivate", v)}
          />
        </LayoutContainer>
      </LayoutContainer>

      {form.repositoryPrivate ? (
        <FormField label={ADMIN_CONSTANTS.projects.fields.repositoryNote}>
          <Input
            value={form.repositoryNote}
            onChange={(e) => onUpdate("repositoryNote", e.target.value)}
          />
        </FormField>
      ) : null}
    </LayoutContainer>
  );
}

function ProjectCaseStudySection({
  form,
  onUpdate,
}: {
  form: ProjectFormState;
  onUpdate: <K extends keyof ProjectFormState>(key: K, value: ProjectFormState[K]) => void;
}) {
  return (
    <LayoutContainer layout="surface" padding="md" gap="md">
      <Title as="h4" size="sm">
        {ADMIN_CONSTANTS.projects.sections.caseStudyTitle}
      </Title>

      <FormField label={ADMIN_CONSTANTS.projects.fields.problemStatement} required>
        <Textarea
          rows={3}
          value={form.problemStatement}
          onChange={(e) => onUpdate("problemStatement", e.target.value)}
        />
      </FormField>

      <LayoutContainer layout="grid-2" gap="sm">
        <FormField label={ADMIN_CONSTANTS.projects.fields.architectureDecisions} required>
          <Textarea
            rows={5}
            value={form.architectureDecisions}
            onChange={(e) => onUpdate("architectureDecisions", e.target.value)}
          />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.projects.fields.tradeOffs} required>
          <Textarea
            rows={5}
            value={form.tradeOffs}
            onChange={(e) => onUpdate("tradeOffs", e.target.value)}
          />
        </FormField>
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
    <LayoutContainer layout="surface" padding="md" gap="md">
      <Title as="h4" size="sm">
        {ADMIN_CONSTANTS.projects.sections.mediaTitle}
      </Title>

      <LayoutContainer layout="stack" gap="xs">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
          <Text as="span" size="xs" weight="semibold" tone="secondary">
            {ADMIN_CONSTANTS.projects.sections.coverLabel}
          </Text>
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
        </LayoutContainer>
        {form.coverImageUrl ? (
          <LayoutContainer layout="card" padding="sm" gap="xs">
            <SafeImage
              src={form.coverImageUrl}
              alt={ADMIN_CONSTANTS.projects.fields.coverPreviewAlt}
              width={480}
              height={270}
            />
          </LayoutContainer>
        ) : null}
      </LayoutContainer>

      <LayoutContainer layout="divider" gap="sm">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
          <Text as="span" size="xs" weight="semibold" tone="secondary">
            {ADMIN_CONSTANTS.projects.sections.galleryLabel}
          </Text>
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
        </LayoutContainer>

        {form.gallery.length > 0 ? (
          <LayoutContainer layout="grid-2" gap="sm">
            {form.gallery.map((item, index) => (
              <LayoutContainer key={`${item.imageUrl}-${index}`} layout="card" padding="sm" gap="xs">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.caption || form.title || "Galeria"}
                  width={360}
                  height={202}
                />
                <LayoutContainer layout="inline-add" gap="xs" align="center">
                  <Input
                    value={item.caption ?? ""}
                    placeholder={ADMIN_CONSTANTS.projects.fields.captionPlaceholder}
                    onChange={(e) => onUpdateCaption(index, e.target.value)}
                  />
                  <Button
                    variant="danger-ghost"
                    size="sm"
                    iconOnly
                    ariaLabel={`${ADMIN_CONSTANTS.projects.removeGalleryItem} ${index + 1}`}
                    leftIcon={<Trash2 size={15} />}
                    onClick={() => onRemoveGalleryItem(index)}
                  />
                </LayoutContainer>
              </LayoutContainer>
            ))}
          </LayoutContainer>
        ) : null}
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
      size="xl"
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
        <ProjectIdentitySection form={props.form} onUpdate={props.onUpdate} />
        <ProjectCaseStudySection form={props.form} onUpdate={props.onUpdate} />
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
