"use client";

import React from "react";
import { ExternalLink as ExternalLinkIcon, Plus, Save, Trash2 } from "lucide-react";
import type { AvailabilityStatus, ProfileSocialLink } from "@/shared/types";
import {
  Button,
  ExternalLink,
  FileTriggerButton,
  Input,
  LayoutContainer,
  PdfPreview,
  Select,
  Text,
  Textarea,
  Title,
} from "@/shared/ui/atoms";
import { FormField, ImageEditorModal, LoadingState, SafeImage, Toast } from "@/shared/ui/molecules";
import { resolveMediaSrc } from "@/shared/utils/sanitize";
import {
  getSocialNetworkMeta,
  previewSocialUrl,
  SOCIAL_NETWORK_OPTIONS,
} from "@/shared/utils/social-links";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminProfile, type ProfileFormState } from "../hooks/useAdminProfile";
import { AdminPasswordCard } from "./AdminPasswordCard";
import { GestaoShell } from "./GestaoShell";

function SectionSaveFooter({
  label,
  isLoading,
  disabled,
  onSave,
}: {
  label: string;
  isLoading: boolean;
  disabled: boolean;
  onSave: () => void;
}) {
  return (
    <LayoutContainer layout="divider" gap="none">
      <LayoutContainer layout="row" justify="end">
        <Button
          variant="primary"
          size="sm"
          isLoading={isLoading}
          disabled={disabled}
          leftIcon={<Save size={15} />}
          onClick={onSave}
        >
          {label}
        </Button>
      </LayoutContainer>
    </LayoutContainer>
  );
}

function ProfileBasicSection({
  form,
  isSaving,
  disabled,
  onUpdate,
  onSave,
}: {
  form: ProfileFormState;
  isSaving: boolean;
  disabled: boolean;
  onUpdate: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
  onSave: () => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.fields.basicTitle}
        </Title>
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.basicSubtitle}
        </Text>
      </LayoutContainer>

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

      <SectionSaveFooter
        label={ADMIN_CONSTANTS.profile.saveBasicButton}
        isLoading={isSaving}
        disabled={disabled}
        onSave={onSave}
      />
    </LayoutContainer>
  );
}

function SocialLinkRow({
  item,
  index,
  onUpdate,
  onRemove,
}: {
  item: ProfileSocialLink;
  index: number;
  onUpdate: (index: number, field: "network" | "handle", value: string) => void;
  onRemove: (index: number) => void;
}) {
  const meta = getSocialNetworkMeta(item.network);
  const resolvedPreview = previewSocialUrl(item.network, item.handle);

  return (
    <LayoutContainer layout="compact-row" padding="sm" gap="sm" align="center">
      <Select
        id={`social-network-${index}`}
        aria-label={`${ADMIN_CONSTANTS.profile.fields.socialNetworkLabel} ${index + 1}`}
        options={SOCIAL_NETWORK_OPTIONS.map((opt) => ({
          value: opt.value,
          label: opt.label,
        }))}
        value={item.network}
        onChange={(e) => onUpdate(index, "network", e.target.value)}
      />

      <Input
        id={`social-handle-${index}`}
        aria-label={`${ADMIN_CONSTANTS.profile.fields.socialHandleLabel} ${index + 1}`}
        prefix={meta.baseUrl}
        placeholder={meta.placeholder}
        value={item.handle}
        onChange={(e) => onUpdate(index, "handle", e.target.value)}
      />

      <LayoutContainer layout="row" align="center" justify="end" gap="xs">
        <ExternalLink
          href={resolvedPreview}
          variant="ghost"
          size="sm"
          iconOnly
          ariaLabel={`${ADMIN_CONSTANTS.profile.fields.openSocialLinkAria}: ${resolvedPreview}`}
          leftIcon={<ExternalLinkIcon size={15} />}
        />
        <Button
          variant="danger-ghost"
          size="sm"
          iconOnly
          ariaLabel={ADMIN_CONSTANTS.profile.fields.removeSocialButton}
          leftIcon={<Trash2 size={16} />}
          onClick={() => onRemove(index)}
        />
      </LayoutContainer>
    </LayoutContainer>
  );
}

function ProfileSocialLinksSection({
  form,
  isSaving,
  disabled,
  onUpdateField,
  onAddSocial,
  onUpdateSocial,
  onRemoveSocial,
  onSave,
}: {
  form: ProfileFormState;
  isSaving: boolean;
  disabled: boolean;
  onUpdateField: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
  onAddSocial: () => void;
  onUpdateSocial: (index: number, field: "network" | "handle", value: string) => void;
  onRemoveSocial: (index: number) => void;
  onSave: () => void;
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

      <LayoutContainer layout="divider" gap="sm">
        <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
          <Text as="span" size="sm" weight="semibold">
            {ADMIN_CONSTANTS.profile.fields.socialListHeading}
          </Text>
          <Button variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={onAddSocial}>
            {ADMIN_CONSTANTS.profile.fields.addSocialButton}
          </Button>
        </LayoutContainer>

        {form.socialLinks.length === 0 ? (
          <Text size="xs" tone="secondary">
            {ADMIN_CONSTANTS.profile.fields.emptySocialHint}
          </Text>
        ) : (
          <LayoutContainer layout="stack" gap="xs">
            {form.socialLinks.map((item, idx) => (
              <SocialLinkRow
                key={`social-${idx}`}
                item={item}
                index={idx}
                onUpdate={onUpdateSocial}
                onRemove={onRemoveSocial}
              />
            ))}
          </LayoutContainer>
        )}
      </LayoutContainer>

      <SectionSaveFooter
        label={ADMIN_CONSTANTS.profile.saveChannelsButton}
        isLoading={isSaving}
        disabled={disabled}
        onSave={onSave}
      />
    </LayoutContainer>
  );
}

function MediaPreviewCard({
  title,
  rawUrl,
  children,
}: {
  title: string;
  rawUrl: string;
  children: React.ReactNode;
}) {
  const resolvedUrl = resolveMediaSrc(rawUrl);
  if (!resolvedUrl) {
    return null;
  }

  return (
    <LayoutContainer layout="surface" padding="sm" gap="xs">
      <LayoutContainer layout="row" align="center" justify="between" gap="xs">
        <Text as="span" size="xs" weight="medium" tone="secondary">
          {title}
        </Text>
        <ExternalLink
          href={resolvedUrl}
          variant="inline"
          size="sm"
          rightIcon={<ExternalLinkIcon size={12} />}
        >
          {ADMIN_CONSTANTS.profile.fields.openMediaLink}
        </ExternalLink>
      </LayoutContainer>
      {children}
    </LayoutContainer>
  );
}

function ProfileMediaSection({
  form,
  isUploadingAvatar,
  isUploadingResume,
  isSaving,
  disabled,
  onUpdate,
  onUploadAvatar,
  onUploadResume,
  onSave,
}: {
  form: ProfileFormState;
  isUploadingAvatar: boolean;
  isUploadingResume: boolean;
  isSaving: boolean;
  disabled: boolean;
  onUpdate: <K extends keyof ProfileFormState>(key: K, value: ProfileFormState[K]) => void;
  onUploadAvatar: (file: File) => void;
  onUploadResume: (file: File) => void;
  onSave: () => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.fields.mediaTitle}
        </Title>
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.profile.fields.mediaSubtitle}
        </Text>
      </LayoutContainer>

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
          <MediaPreviewCard
            title={ADMIN_CONSTANTS.profile.fields.avatarPreviewTitle}
            rawUrl={form.avatarUrl}
          >
            <SafeImage src={form.avatarUrl} alt={form.fullName || "Avatar"} width={140} height={140} />
          </MediaPreviewCard>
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
          <MediaPreviewCard
            title={ADMIN_CONSTANTS.profile.fields.resumePreviewTitle}
            rawUrl={form.resumePdfUrl}
          >
            <PdfPreview
              src={form.resumePdfUrl}
              title={ADMIN_CONSTANTS.profile.fields.resumePreviewTitle}
            />
          </MediaPreviewCard>
        </LayoutContainer>
      </LayoutContainer>

      <SectionSaveFooter
        label={ADMIN_CONSTANTS.profile.saveMediaButton}
        isLoading={isSaving}
        disabled={disabled}
        onSave={onSave}
      />
    </LayoutContainer>
  );
}

function ProfileStacksSection({
  form,
  isSaving,
  disabled,
  onAddStack,
  onUpdateStack,
  onRemoveStack,
  onSave,
}: {
  form: ProfileFormState;
  isSaving: boolean;
  disabled: boolean;
  onAddStack: () => void;
  onUpdateStack: (idx: number, field: "category" | "name", value: string) => void;
  onRemoveStack: (idx: number) => void;
  onSave: () => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <LayoutContainer layout="stack" gap="xs">
          <Title as="h3" size="md">
            {ADMIN_CONSTANTS.profile.fields.stacksTitle}
          </Title>
          <Text size="xs" tone="secondary">
            {ADMIN_CONSTANTS.profile.fields.stacksSubtitle}
          </Text>
        </LayoutContainer>
        <Button variant="secondary" size="sm" leftIcon={<Plus size={14} />} onClick={onAddStack}>
          {ADMIN_CONSTANTS.profile.addStackButton}
        </Button>
      </LayoutContainer>

      <LayoutContainer layout="stack" gap="xs">
        {form.stacks.map((item, idx) => (
          <LayoutContainer key={`stack-${idx}`} layout="compact-row" padding="sm" gap="sm" align="center">
            <Input
              aria-label={ADMIN_CONSTANTS.profile.fields.stackCategory}
              placeholder={ADMIN_CONSTANTS.profile.fields.stackCategory}
              value={item.category}
              onChange={(e) => onUpdateStack(idx, "category", e.target.value)}
            />
            <Input
              aria-label={ADMIN_CONSTANTS.profile.fields.stackName}
              placeholder={ADMIN_CONSTANTS.profile.fields.stackName}
              value={item.name}
              onChange={(e) => onUpdateStack(idx, "name", e.target.value)}
            />
            <LayoutContainer layout="row" align="center" justify="end">
              <Button
                variant="danger-ghost"
                size="sm"
                iconOnly
                ariaLabel={ADMIN_CONSTANTS.profile.removeStackButton}
                leftIcon={<Trash2 size={16} />}
                onClick={() => onRemoveStack(idx)}
              />
            </LayoutContainer>
          </LayoutContainer>
        ))}
      </LayoutContainer>

      <SectionSaveFooter
        label={ADMIN_CONSTANTS.profile.saveStacksButton}
        isLoading={isSaving}
        disabled={disabled}
        onSave={onSave}
      />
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
          <ProfileBasicSection
            form={vm.form}
            isSaving={vm.savingSection === "basic"}
            disabled={busy}
            onUpdate={vm.updateField}
            onSave={vm.saveBasicInfo}
          />
          <ProfileSocialLinksSection
            form={vm.form}
            isSaving={vm.savingSection === "channels"}
            disabled={busy}
            onUpdateField={vm.updateField}
            onAddSocial={vm.addSocialLink}
            onUpdateSocial={vm.updateSocialLink}
            onRemoveSocial={vm.removeSocialLink}
            onSave={vm.saveChannels}
          />
          <ProfileMediaSection
            form={vm.form}
            isUploadingAvatar={vm.isUploadingAvatar}
            isUploadingResume={vm.isUploadingResume}
            isSaving={vm.savingSection === "media"}
            disabled={busy}
            onUpdate={vm.updateField}
            onUploadAvatar={vm.openAvatarEditor}
            onUploadResume={vm.uploadResumePdf}
            onSave={vm.saveMedia}
          />
          <ProfileStacksSection
            form={vm.form}
            isSaving={vm.savingSection === "stacks"}
            disabled={busy}
            onAddStack={vm.addStack}
            onUpdateStack={vm.updateStack}
            onRemoveStack={vm.removeStack}
            onSave={vm.saveStacks}
          />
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
