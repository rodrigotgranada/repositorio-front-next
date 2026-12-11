"use client";

import React from "react";
import { Plus, Save } from "lucide-react";
import type { AvailabilityStatus } from "@/shared/types";
import {
  Badge,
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
import {
  getSocialNetworkMeta,
  previewSocialUrl,
  SOCIAL_NETWORK_OPTIONS,
} from "@/shared/utils/social-links";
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
  onUpdateField,
  onAddSocial,
  onUpdateSocial,
  onRemoveSocial,
}: {
  form: ProfileFormState;
  onUpdateField: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
  onAddSocial: () => void;
  onUpdateSocial: (index: number, field: "network" | "handle", value: string) => void;
  onRemoveSocial: (index: number) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <LayoutContainer layout="stack" gap="xs">
          <Title as="h3" size="md">
            {ADMIN_CONSTANTS.profile.fields.socialTitle}
          </Title>
          <Text size="xs" tone="secondary">
            {ADMIN_CONSTANTS.profile.fields.socialSubtitle}
          </Text>
        </LayoutContainer>
        <Button variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={onAddSocial}>
          {ADMIN_CONSTANTS.profile.fields.addSocialButton}
        </Button>
      </LayoutContainer>

      <FormField
        label={ADMIN_CONSTANTS.profile.fields.contactEmail}
        htmlFor="profile-contact-email"
        required
      >
        <Input
          id="profile-contact-email"
          type="email"
          value={form.contactEmail}
          onChange={(e) => onUpdateField("contactEmail", e.target.value)}
        />
      </FormField>

      {form.socialLinks.length === 0 ? (
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.emptySocialHint}
        </Text>
      ) : null}

      {form.socialLinks.map((item, idx) => {
        const meta = getSocialNetworkMeta(item.network);
        const resolvedPreview = previewSocialUrl(item.network, item.handle);
        return (
          <LayoutContainer key={`social-${idx}`} layout="surface" padding="sm" gap="sm">
            <LayoutContainer layout="grid-2" gap="sm">
              <FormField
                label={ADMIN_CONSTANTS.profile.fields.socialNetworkLabel}
                htmlFor={`social-network-${idx}`}
              >
                <Select
                  id={`social-network-${idx}`}
                  options={SOCIAL_NETWORK_OPTIONS.map((opt) => ({
                    value: opt.value,
                    label: opt.label,
                  }))}
                  value={item.network}
                  onChange={(e) => onUpdateSocial(idx, "network", e.target.value)}
                />
              </FormField>

              <FormField
                label={ADMIN_CONSTANTS.profile.fields.socialHandleLabel}
                htmlFor={`social-handle-${idx}`}
              >
                <Input
                  id={`social-handle-${idx}`}
                  placeholder={meta.placeholder}
                  value={item.handle}
                  onChange={(e) => onUpdateSocial(idx, "handle", e.target.value)}
                />
              </FormField>
            </LayoutContainer>

            <LayoutContainer layout="row-wrap" align="center" justify="between" gap="xs">
              <LayoutContainer layout="row-wrap" align="center" gap="xs">
                <Text as="span" size="xs" tone="secondary">
                  {ADMIN_CONSTANTS.profile.fields.socialDomainPrefixLabel}
                </Text>
                <Badge tone="neutral">{meta.baseUrl}</Badge>
                {resolvedPreview ? (
                  <Text as="span" size="xs" tone="primary">
                    {`${ADMIN_CONSTANTS.profile.fields.socialPreviewLabel} ${resolvedPreview}`}
                  </Text>
                ) : null}
              </LayoutContainer>
              <Button variant="danger" size="sm" onClick={() => onRemoveSocial(idx)}>
                {ADMIN_CONSTANTS.profile.fields.removeSocialButton}
              </Button>
            </LayoutContainer>
          </LayoutContainer>
        );
      })}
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
          <ProfileSocialLinksSection
            form={vm.form}
            onUpdateField={vm.updateField}
            onAddSocial={vm.addSocialLink}
            onUpdateSocial={vm.updateSocialLink}
            onRemoveSocial={vm.removeSocialLink}
          />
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
