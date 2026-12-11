"use client";

import React from "react";
import { Plus, Save } from "lucide-react";
import type { AvailabilityStatus } from "@/shared/types";
import {
  Button,
  FileTriggerButton,
  Input,
  LayoutContainer,
  Select,
  Text,
  Textarea,
  Title,
} from "@/shared/ui/atoms";
import { FormField, ImageEditorModal, LoadingState, SafeImage, Toast } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProfile, type ProfileFormState } from "../hooks/useAdminProfile";
import { AdminPasswordCard } from "./AdminPasswordCard";
import { GestaoShell } from "./GestaoShell";

function ProfileBasicSection({
  form,
  onUpdate,
}: {
  form: ProfileFormState;
  onUpdate: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="grid-2" gap="md">
        <FormField label={ADMIN_CONSTANTS.profile.fields.fullName} required>
          <Input value={form.fullName} onChange={(e) => onUpdate("fullName", e.target.value)} />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.profile.fields.headline} required>
          <Input value={form.headline} onChange={(e) => onUpdate("headline", e.target.value)} />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.profile.fields.location}>
          <Input value={form.location} onChange={(e) => onUpdate("location", e.target.value)} />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.profile.fields.availabilityStatus} required>
          <Select
            options={[...ADMIN_CONSTANTS.profile.availabilityOptions]}
            value={form.availabilityStatus}
            onChange={(e) => onUpdate("availabilityStatus", e.target.value as AvailabilityStatus)}
          />
        </FormField>
      </LayoutContainer>

      <FormField label={ADMIN_CONSTANTS.profile.fields.pitch} required>
        <Textarea rows={2} value={form.pitch} onChange={(e) => onUpdate("pitch", e.target.value)} />
      </FormField>

      <FormField label={ADMIN_CONSTANTS.profile.fields.bio} required>
        <Textarea rows={4} value={form.bio} onChange={(e) => onUpdate("bio", e.target.value)} />
      </FormField>
    </LayoutContainer>
  );
}

function ProfileSocialLinksSection({
  form,
  onUpdate,
}: {
  form: ProfileFormState;
  onUpdate: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.fields.socialTitle}
        </Title>
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.socialSubtitle}
        </Text>
      </LayoutContainer>

      <LayoutContainer layout="grid-2" gap="md">
        <FormField
          label={ADMIN_CONSTANTS.profile.fields.contactEmail}
          htmlFor="profile-contact-email"
          required
        >
          <Input
            id="profile-contact-email"
            type="email"
            value={form.contactEmail}
            onChange={(e) => onUpdate("contactEmail", e.target.value)}
          />
        </FormField>
        <FormField
          label={ADMIN_CONSTANTS.profile.fields.whatsappUrl}
          htmlFor="profile-whatsapp-url"
        >
          <Input
            id="profile-whatsapp-url"
            placeholder={ADMIN_CONSTANTS.profile.fields.whatsappPlaceholder}
            value={form.whatsappUrl}
            onChange={(e) => onUpdate("whatsappUrl", e.target.value)}
          />
        </FormField>
        <FormField
          label={ADMIN_CONSTANTS.profile.fields.linkedinUrl}
          htmlFor="profile-linkedin-url"
        >
          <Input
            id="profile-linkedin-url"
            placeholder={ADMIN_CONSTANTS.profile.fields.linkedinPlaceholder}
            value={form.linkedinUrl}
            onChange={(e) => onUpdate("linkedinUrl", e.target.value)}
          />
        </FormField>
        <FormField label={ADMIN_CONSTANTS.profile.fields.githubUrl} htmlFor="profile-github-url">
          <Input
            id="profile-github-url"
            placeholder={ADMIN_CONSTANTS.profile.fields.githubPlaceholder}
            value={form.githubUrl}
            onChange={(e) => onUpdate("githubUrl", e.target.value)}
          />
        </FormField>
        <FormField
          label={ADMIN_CONSTANTS.profile.fields.instagramUrl}
          htmlFor="profile-instagram-url"
        >
          <Input
            id="profile-instagram-url"
            placeholder={ADMIN_CONSTANTS.profile.fields.instagramPlaceholder}
            value={form.instagramUrl}
            onChange={(e) => onUpdate("instagramUrl", e.target.value)}
          />
        </FormField>
        <FormField
          label={ADMIN_CONSTANTS.profile.fields.twitterUrl}
          htmlFor="profile-twitter-url"
        >
          <Input
            id="profile-twitter-url"
            placeholder={ADMIN_CONSTANTS.profile.fields.twitterPlaceholder}
            value={form.twitterUrl}
            onChange={(e) => onUpdate("twitterUrl", e.target.value)}
          />
        </FormField>
      </LayoutContainer>
    </LayoutContainer>
  );
}

function ProfileMediaSection({
  form,
  isUploadingAvatar,
  isUploadingResume,
  onUpdate,
  onUploadAvatar,
  onUploadResume,
}: {
  form: ProfileFormState;
  isUploadingAvatar: boolean;
  isUploadingResume: boolean;
  onUpdate: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
  onUploadAvatar: (file: File) => void;
  onUploadResume: (file: File) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="grid-2" gap="md">
        <LayoutContainer layout="stack" gap="xs">
          <FormField label={ADMIN_CONSTANTS.profile.fields.avatarUrl}>
            <Input value={form.avatarUrl} onChange={(e) => onUpdate("avatarUrl", e.target.value)} />
          </FormField>
          <FileTriggerButton
            label={ADMIN_CONSTANTS.profile.uploadAvatarButton}
            accept="image/png,image/jpeg,image/webp"
            isLoading={isUploadingAvatar}
            disabled={isUploadingAvatar}
            onFileSelected={onUploadAvatar}
          />
          {form.avatarUrl ? (
            <SafeImage src={form.avatarUrl} alt={form.fullName || "Avatar"} width={120} height={120} />
          ) : null}
        </LayoutContainer>

        <LayoutContainer layout="stack" gap="xs">
          <FormField label={ADMIN_CONSTANTS.profile.fields.resumePdfUrl}>
            <Input value={form.resumePdfUrl} onChange={(e) => onUpdate("resumePdfUrl", e.target.value)} />
          </FormField>
          <FileTriggerButton
            label={ADMIN_CONSTANTS.profile.uploadResumeButton}
            accept="application/pdf"
            isLoading={isUploadingResume}
            disabled={isUploadingResume}
            onFileSelected={onUploadResume}
          />
        </LayoutContainer>
      </LayoutContainer>
    </LayoutContainer>
  );
}

function ProfileStacksSection({
  form,
  onAddStack,
  onUpdateStack,
  onRemoveStack,
}: {
  form: ProfileFormState;
  onAddStack: () => void;
  onUpdateStack: (idx: number, field: "category" | "name", value: string) => void;
  onRemoveStack: (idx: number) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.fields.stacksTitle}
        </Title>
        <Button variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={onAddStack}>
          {ADMIN_CONSTANTS.profile.addStackButton}
        </Button>
      </LayoutContainer>

      {form.stacks.map((item, idx) => (
        <LayoutContainer key={`stack-${idx}`} layout="row-wrap" align="end" gap="sm">
          <FormField label={ADMIN_CONSTANTS.profile.fields.stackCategory}>
            <Input
              value={item.category}
              onChange={(e) => onUpdateStack(idx, "category", e.target.value)}
            />
          </FormField>
          <FormField label={ADMIN_CONSTANTS.profile.fields.stackName}>
            <Input value={item.name} onChange={(e) => onUpdateStack(idx, "name", e.target.value)} />
          </FormField>
          <Button variant="danger" size="sm" onClick={() => onRemoveStack(idx)}>
            {ADMIN_CONSTANTS.profile.removeStackButton}
          </Button>
        </LayoutContainer>
      ))}
    </LayoutContainer>
  );
}

export function GestaoProfilePage() {
  const vm = useAdminProfile();
  const busy = vm.isSaving || vm.isUploadingAvatar || vm.isUploadingResume;

  return (
    <GestaoShell
      currentPath="/gestao/perfil"
      title={ADMIN_CONSTANTS.profile.title}
      subtitle={ADMIN_CONSTANTS.profile.subtitle}
    >
      {vm.feedback ? (
        <Toast message={vm.feedback.message} type={vm.feedback.type} onDismiss={vm.dismissFeedback} />
      ) : null}

      {vm.isLoading ? (
        <LoadingState />
      ) : (
        <LayoutContainer layout="stack" gap="md">
          <ProfileBasicSection form={vm.form} onUpdate={vm.updateField} />
          <ProfileSocialLinksSection form={vm.form} onUpdate={vm.updateField} />
          <ProfileMediaSection
            form={vm.form}
            isUploadingAvatar={vm.isUploadingAvatar}
            isUploadingResume={vm.isUploadingResume}
            onUpdate={vm.updateField}
            onUploadAvatar={vm.openAvatarEditor}
            onUploadResume={vm.uploadResumePdf}
          />
          <ProfileStacksSection
            form={vm.form}
            onAddStack={vm.addStack}
            onUpdateStack={vm.updateStack}
            onRemoveStack={vm.removeStack}
          />
          <LayoutContainer layout="row" justify="end">
            <Button
              variant="primary"
              isLoading={vm.isSaving}
              disabled={busy}
              leftIcon={<Save size={16} />}
              onClick={vm.saveProfile}
            >
              {ADMIN_CONSTANTS.profile.saveButton}
            </Button>
          </LayoutContainer>
          <AdminPasswordCard />
        </LayoutContainer>
      )}
      <ImageEditorModal
        file={vm.pendingAvatarFile}
        defaultMode="circle"
        onClose={vm.closeAvatarEditor}
        onConfirm={vm.confirmAvatarUpload}
      />
    </GestaoShell>
  );
}
