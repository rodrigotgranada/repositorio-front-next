"use client";

import React from "react";
import { Mail, RefreshCw, Save } from "lucide-react";
import type { UpdateAdminSettingsPayload } from "@/shared/types";
import { Button, Input, LayoutContainer, NavLink, Select, Switch, Text, Title } from "@/shared/ui/atoms";
import { FormField, LoadingState, SectionHeader, Toast } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import {
  useAdminOverview,
  type BooleanSettingKey,
  type OverviewMetrics,
  type TextSettingKey,
} from "../hooks/useAdminOverview";
import { GestaoShell } from "./GestaoShell";

const MODULE_SWITCHES: Array<{ key: BooleanSettingKey; label: string }> = [
  { key: "projectsEnabled", label: ADMIN_CONSTANTS.overview.switches.projectsEnabled },
  { key: "aboutEnabled", label: ADMIN_CONSTANTS.overview.switches.aboutEnabled },
  { key: "experiencesEnabled", label: ADMIN_CONSTANTS.overview.switches.experiencesEnabled },
  { key: "contactEnabled", label: ADMIN_CONSTANTS.overview.switches.contactEnabled },
  { key: "adminLinkEnabled", label: ADMIN_CONSTANTS.overview.switches.adminLinkEnabled },
];

function OverviewMetricsGrid({ metrics }: { metrics: OverviewMetrics }) {
  const items = [
    { label: ADMIN_CONSTANTS.overview.metrics.projects, value: metrics.projectsCount },
    { label: ADMIN_CONSTANTS.overview.metrics.experiences, value: metrics.experiencesCount },
    { label: ADMIN_CONSTANTS.overview.metrics.messages, value: metrics.messagesCount },
  ];

  return (
    <LayoutContainer layout="grid-3" gap="md">
      {items.map((item) => (
        <LayoutContainer key={item.label} layout="card" padding="md" gap="xs">
          <Text size="xs" tone="secondary" weight="medium">
            {item.label}
          </Text>
          <Title as="h3" size="xl">
            {item.value}
          </Title>
        </LayoutContainer>
      ))}
    </LayoutContainer>
  );
}

function ModuleSwitchesCard({
  form,
  onToggle,
}: {
  form: UpdateAdminSettingsPayload;
  onToggle: (key: BooleanSettingKey, checked: boolean) => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <SectionHeader
        title={ADMIN_CONSTANTS.overview.modulesSectionTitle}
        subtitle={ADMIN_CONSTANTS.overview.modulesSectionSubtitle}
      />
      <LayoutContainer layout="stack" gap="sm">
        {MODULE_SWITCHES.map((item) => (
          <LayoutContainer key={item.key} layout="row" align="center" justify="between" gap="sm">
            <Text size="sm" tone="primary">
              {item.label}
            </Text>
            <Switch
              label={item.label}
              checked={form[item.key]}
              onCheckedChange={(checked) => onToggle(item.key, checked)}
            />
          </LayoutContainer>
        ))}
      </LayoutContainer>
    </LayoutContainer>
  );
}

function OperationalSettingsCard({
  form,
  isEditable,
  onToggleEditable,
  onToggle,
  onTextChange,
  onProviderChange,
}: {
  form: UpdateAdminSettingsPayload;
  isEditable: boolean;
  onToggleEditable: (checked: boolean) => void;
  onToggle: (key: BooleanSettingKey, checked: boolean) => void;
  onTextChange: (key: TextSettingKey, value: string) => void;
  onProviderChange: (value: "local" | "firebase") => void;
}) {
  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="row-wrap" align="center" justify="between" gap="sm">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.overview.operationalTitle}
        </Title>
        <LayoutContainer layout="row" align="center" gap="sm">
          <Text size="xs" tone="secondary" weight="medium">
            {ADMIN_CONSTANTS.overview.unlockOperationalLabel}
          </Text>
          <Switch
            label={ADMIN_CONSTANTS.overview.unlockOperationalLabel}
            checked={isEditable}
            onCheckedChange={onToggleEditable}
          />
        </LayoutContainer>
      </LayoutContainer>

      {!isEditable ? (
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.overview.lockedOperationalHint}
        </Text>
      ) : null}

      <LayoutContainer layout="stack" gap="xs">
        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <Text size="sm" tone="primary">
            {ADMIN_CONSTANTS.overview.fields.emailEnabled}
          </Text>
          <Switch
            label={ADMIN_CONSTANTS.overview.fields.emailEnabled}
            checked={form.emailEnabled}
            disabled={!isEditable}
            onCheckedChange={(checked) => onToggle("emailEnabled", checked)}
          />
        </LayoutContainer>
        <Text size="xs" tone="secondary">
          {ADMIN_CONSTANTS.overview.emailHint}
        </Text>
        {!form.emailEnabled ? (
          <Text size="xs" tone="warning" weight="medium">
            {ADMIN_CONSTANTS.overview.emailDisabledWarning}
          </Text>
        ) : null}
      </LayoutContainer>

      <LayoutContainer layout="grid-2" gap="md">
        <FormField label={ADMIN_CONSTANTS.overview.fields.emailFrom} htmlFor="set-email-from">
          <Input
            id="set-email-from"
            value={form.emailFrom}
            disabled={!isEditable}
            onChange={(e) => onTextChange("emailFrom", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.overview.fields.emailTo} htmlFor="set-email-to">
          <Input
            id="set-email-to"
            value={form.emailTo ?? ""}
            disabled={!isEditable}
            onChange={(e) => onTextChange("emailTo", e.target.value)}
          />
        </FormField>

        <FormField
          label={ADMIN_CONSTANTS.overview.fields.storageProvider}
          htmlFor="set-storage-provider"
        >
          <Select
            id="set-storage-provider"
            options={[...ADMIN_CONSTANTS.overview.storageOptions]}
            value={form.storageProvider}
            disabled={!isEditable}
            onChange={(e) => onProviderChange(e.target.value as "local" | "firebase")}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.overview.fields.firebaseBucket} htmlFor="set-fb-bucket">
          <Input
            id="set-fb-bucket"
            value={form.firebaseBucket ?? ""}
            disabled={!isEditable}
            onChange={(e) => onTextChange("firebaseBucket", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.overview.fields.firebaseFolder} htmlFor="set-fb-folder">
          <Input
            id="set-fb-folder"
            value={form.firebaseFolder}
            disabled={!isEditable}
            onChange={(e) => onTextChange("firebaseFolder", e.target.value)}
          />
        </FormField>

        <FormField
          label={ADMIN_CONSTANTS.overview.fields.storagePublicBaseUrl}
          htmlFor="set-base-url"
        >
          <Input
            id="set-base-url"
            value={form.storagePublicBaseUrl}
            disabled={!isEditable}
            onChange={(e) => onTextChange("storagePublicBaseUrl", e.target.value)}
          />
        </FormField>
      </LayoutContainer>
    </LayoutContainer>
  );
}

export function GestaoOverviewPage() {
  const overview = useAdminOverview();

  return (
    <GestaoShell
      currentPath="/gestao"
      title={ADMIN_CONSTANTS.overview.title}
      subtitle={ADMIN_CONSTANTS.overview.subtitle}
      action={
        <LayoutContainer layout="row-wrap" align="center" gap="xs">
          <NavLink href="/gestao/perfil" variant="button-secondary">
            {ADMIN_CONSTANTS.overview.socialShortcutLabel}
          </NavLink>
          <Button
            variant="secondary"
            size="sm"
            isLoading={overview.isRevalidating}
            disabled={overview.isRevalidating}
            leftIcon={<RefreshCw size={14} />}
            onClick={overview.revalidateCache}
          >
            {ADMIN_CONSTANTS.overview.revalidateButton}
          </Button>
        </LayoutContainer>
      }
    >
      {overview.feedback ? (
        <Toast
          message={overview.feedback.message}
          type={overview.feedback.type}
          onDismiss={overview.dismissFeedback}
        />
      ) : null}

      <OverviewMetricsGrid metrics={overview.metrics} />

      {overview.isLoading || !overview.settingsForm ? (
        <LoadingState />
      ) : (
        <>
          <ModuleSwitchesCard form={overview.settingsForm} onToggle={overview.toggleFlag} />
          <OperationalSettingsCard
            form={overview.settingsForm}
            isEditable={overview.isOperationalEditable}
            onToggleEditable={overview.toggleOperationalEdit}
            onToggle={overview.toggleFlag}
            onTextChange={overview.updateTextField}
            onProviderChange={overview.updateStorageProvider}
          />
          <LayoutContainer layout="row-wrap" align="center" justify="end" gap="sm">
            <Button
              variant="secondary"
              isLoading={overview.isTestingEmail}
              disabled={overview.isTestingEmail || overview.isSaving}
              leftIcon={<Mail size={16} />}
              onClick={overview.testEmailDelivery}
            >
              {overview.isTestingEmail
                ? ADMIN_CONSTANTS.overview.testingEmailLabel
                : ADMIN_CONSTANTS.overview.testEmailButton}
            </Button>
            <Button
              variant="primary"
              isLoading={overview.isSaving}
              disabled={overview.isSaving}
              leftIcon={<Save size={16} />}
              onClick={overview.saveSettings}
            >
              {overview.isSaving
                ? ADMIN_CONSTANTS.overview.savingSettingsLabel
                : ADMIN_CONSTANTS.overview.saveSettingsButton}
            </Button>
          </LayoutContainer>
        </>
      )}
    </GestaoShell>
  );
}
