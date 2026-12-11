"use client";

import React from "react";
import { KeyRound } from "lucide-react";
import { Button, Form, Input, LayoutContainer, Text, Title } from "@/shared/ui/atoms";
import { FormField, Toast } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminPassword } from "../hooks/useAdminPassword";

export function AdminPasswordCard() {
  const vm = useAdminPassword();

  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      <LayoutContainer layout="stack" gap="xs">
        <Title as="h3" size="md">
          {ADMIN_CONSTANTS.profile.password.title}
        </Title>
        <Text size="sm" tone="secondary">
          {ADMIN_CONSTANTS.profile.password.subtitle}
        </Text>
      </LayoutContainer>

      {vm.feedback ? (
        <Toast
          message={vm.feedback.message}
          type={vm.feedback.type}
          onDismiss={vm.dismissFeedback}
        />
      ) : null}

      <Form onSubmit={vm.handleSubmit} ariaLabel={ADMIN_CONSTANTS.profile.password.formAriaLabel}>
        <LayoutContainer layout="grid-2" gap="md">
          <FormField
            label={ADMIN_CONSTANTS.profile.password.newPasswordLabel}
            htmlFor="admin-new-password"
            required
          >
            <Input
              id="admin-new-password"
              type="password"
              autoComplete="new-password"
              value={vm.newPassword}
              disabled={vm.isUpdating}
              onChange={(e) => vm.setNewPassword(e.target.value)}
            />
          </FormField>

          <FormField
            label={ADMIN_CONSTANTS.profile.password.confirmPasswordLabel}
            htmlFor="admin-confirm-password"
            required
          >
            <Input
              id="admin-confirm-password"
              type="password"
              autoComplete="new-password"
              value={vm.confirmPassword}
              disabled={vm.isUpdating}
              onChange={(e) => vm.setConfirmPassword(e.target.value)}
            />
          </FormField>
        </LayoutContainer>

        <LayoutContainer layout="row" justify="end">
          <Button
            type="submit"
            variant="secondary"
            isLoading={vm.isUpdating}
            disabled={vm.isUpdating}
            leftIcon={<KeyRound size={16} />}
          >
            {vm.isUpdating
              ? ADMIN_CONSTANTS.profile.password.savingLabel
              : ADMIN_CONSTANTS.profile.password.submitButton}
          </Button>
        </LayoutContainer>
      </Form>
    </LayoutContainer>
  );
}
