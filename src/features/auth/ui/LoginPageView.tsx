"use client";

import React from "react";
import { LockKeyhole, LogIn } from "lucide-react";
import type { PublicProfile, PublicSiteConfig } from "@/shared/types";
import { Badge, Button, Form, Input, LayoutContainer, Text } from "@/shared/ui/atoms";
import { FormField, SectionHeader, Toast } from "@/shared/ui/molecules";
import { PublicPageShell } from "@/shared/ui/organisms";
import { AUTH_CONSTANTS } from "../constants/auth.constants";
import { useAuthLogin } from "../hooks/useAuthLogin";

export interface LoginPageViewProps {
  siteConfig: PublicSiteConfig;
  profile?: PublicProfile | null;
}

interface GoogleLoginBoxProps {
  configured: boolean;
  isGoogleLoading: boolean;
  isBusy: boolean;
  onGoogleLogin: () => void;
}

function GoogleLoginBox({
  configured,
  isGoogleLoading,
  isBusy,
  onGoogleLogin,
}: GoogleLoginBoxProps) {
  return (
    <LayoutContainer layout="surface" padding="md" gap="sm">
      <LayoutContainer layout="row" align="center" justify="between" gap="xs">
        <Text size="sm" weight="semibold" tone="primary">
          {AUTH_CONSTANTS.googleSectionTitle}
        </Text>
        <Badge tone="primary">OAuth</Badge>
      </LayoutContainer>

      <Button
        variant="primary"
        fullWidth
        disabled={!configured || isBusy}
        isLoading={isGoogleLoading}
        leftIcon={<LogIn size={16} />}
        onClick={onGoogleLogin}
      >
        {isGoogleLoading ? AUTH_CONSTANTS.googleLoadingLabel : AUTH_CONSTANTS.googleButtonLabel}
      </Button>

      {!configured ? (
        <Text size="xs" tone="warning">
          {AUTH_CONSTANTS.googleUnavailableHint}
        </Text>
      ) : null}
    </LayoutContainer>
  );
}

export function LoginPageView({ siteConfig, profile }: LoginPageViewProps) {
  const auth = useAuthLogin();

  return (
    <PublicPageShell currentPath="/autenticacao" siteConfig={siteConfig} profile={profile}>
      <SectionHeader
        eyebrow={AUTH_CONSTANTS.eyebrow}
        title={AUTH_CONSTANTS.pageTitle}
        subtitle={AUTH_CONSTANTS.pageSubtitle}
      />

      <LayoutContainer layout="card" padding="lg" gap="md">
        <Toast message={auth.errorMessage} type="error" onDismiss={auth.dismissError} />

        <GoogleLoginBox
          configured={auth.googleConfigured}
          isGoogleLoading={auth.isGoogleLoading}
          isBusy={auth.isBusy}
          onGoogleLogin={auth.handleGoogleLogin}
        />

        <LayoutContainer layout="center" padding="sm">
          <Text as="span" size="xs" tone="secondary" weight="medium">
            {AUTH_CONSTANTS.dividerText}
          </Text>
        </LayoutContainer>

        <Form onSubmit={auth.handlePasswordSubmit} ariaLabel={AUTH_CONSTANTS.formAriaLabel}>
          <FormField
            label={AUTH_CONSTANTS.fields.email.label}
            htmlFor="auth-email"
            error={auth.errors.email?.message}
            required
          >
            <Input
              id="auth-email"
              type="email"
              autoComplete="username"
              placeholder={AUTH_CONSTANTS.fields.email.placeholder}
              hasError={Boolean(auth.errors.email)}
              disabled={auth.isBusy}
              {...auth.register("email")}
            />
          </FormField>

          <FormField
            label={AUTH_CONSTANTS.fields.password.label}
            htmlFor="auth-password"
            error={auth.errors.password?.message}
            required
          >
            <Input
              id="auth-password"
              type="password"
              autoComplete="current-password"
              placeholder={AUTH_CONSTANTS.fields.password.placeholder}
              hasError={Boolean(auth.errors.password)}
              disabled={auth.isBusy}
              {...auth.register("password")}
            />
          </FormField>

          <Button
            type="submit"
            variant="secondary"
            fullWidth
            isLoading={auth.isSubmitting}
            disabled={auth.isBusy}
            leftIcon={<LockKeyhole size={16} />}
          >
            {auth.isSubmitting ? AUTH_CONSTANTS.submittingLabel : AUTH_CONSTANTS.submitLabel}
          </Button>
        </Form>
      </LayoutContainer>
    </PublicPageShell>
  );
}
