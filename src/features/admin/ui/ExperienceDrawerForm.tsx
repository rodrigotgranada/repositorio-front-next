"use client";

import React from "react";
import type { ExperienceType } from "@/shared/types";
import {
  Button,
  Drawer,
  Input,
  LayoutContainer,
  Select,
  Switch,
  Text,
  Textarea,
} from "@/shared/ui/atoms";
import { FormField } from "@/shared/ui/molecules";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import type { ExperienceFormState } from "../hooks/useAdminExperiences";

export interface ExperienceDrawerFormProps {
  isOpen: boolean;
  editingId: string | null;
  form: ExperienceFormState;
  isSaving: boolean;
  onClose: () => void;
  onUpdate: <K extends keyof ExperienceFormState>(key: K, value: ExperienceFormState[K]) => void;
  onSave: () => void;
}

export function ExperienceDrawerForm(props: ExperienceDrawerFormProps) {
  return (
    <Drawer
      isOpen={props.isOpen}
      onClose={props.onClose}
      title={
        props.editingId ? ADMIN_CONSTANTS.experiences.editButton : ADMIN_CONSTANTS.experiences.newButton
      }
      footer={
        <>
          <Button variant="secondary" disabled={props.isSaving} onClick={props.onClose}>
            {ADMIN_CONSTANTS.experiences.cancelButton}
          </Button>
          <Button variant="primary" isLoading={props.isSaving} disabled={props.isSaving} onClick={props.onSave}>
            {ADMIN_CONSTANTS.experiences.saveButton}
          </Button>
        </>
      }
    >
      <LayoutContainer layout="stack" gap="md">
        <FormField label={ADMIN_CONSTANTS.experiences.fields.title} required>
          <Input value={props.form.title} onChange={(e) => props.onUpdate("title", e.target.value)} />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.experiences.fields.organization} required>
          <Input
            value={props.form.organization}
            onChange={(e) => props.onUpdate("organization", e.target.value)}
          />
        </FormField>

        <LayoutContainer layout="grid-2" gap="sm">
          <FormField label={ADMIN_CONSTANTS.experiences.fields.type} required>
            <Select
              options={[...ADMIN_CONSTANTS.experiences.typeOptions]}
              value={props.form.type}
              onChange={(e) => props.onUpdate("type", e.target.value as ExperienceType)}
            />
          </FormField>
          <FormField label={ADMIN_CONSTANTS.experiences.fields.location}>
            <Input
              value={props.form.location}
              onChange={(e) => props.onUpdate("location", e.target.value)}
            />
          </FormField>
        </LayoutContainer>

        <LayoutContainer layout="grid-2" gap="sm">
          <FormField label={ADMIN_CONSTANTS.experiences.fields.startDate} required>
            <Input
              type="date"
              value={props.form.startDate}
              onChange={(e) => props.onUpdate("startDate", e.target.value)}
            />
          </FormField>
          <FormField label={ADMIN_CONSTANTS.experiences.fields.endDate}>
            <Input
              type="date"
              disabled={props.form.current}
              value={props.form.endDate}
              onChange={(e) => props.onUpdate("endDate", e.target.value)}
            />
          </FormField>
        </LayoutContainer>

        <LayoutContainer layout="row" align="center" justify="between" gap="sm">
          <Text size="sm">{ADMIN_CONSTANTS.experiences.fields.current}</Text>
          <Switch
            label={ADMIN_CONSTANTS.experiences.fields.current}
            checked={props.form.current}
            onCheckedChange={(checked) => props.onUpdate("current", checked)}
          />
        </LayoutContainer>

        <FormField label={ADMIN_CONSTANTS.experiences.fields.description} required>
          <Textarea
            rows={4}
            value={props.form.description}
            onChange={(e) => props.onUpdate("description", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.experiences.fields.highlights}>
          <Input
            value={props.form.highlights}
            onChange={(e) => props.onUpdate("highlights", e.target.value)}
          />
        </FormField>

        <FormField label={ADMIN_CONSTANTS.experiences.fields.displayOrder}>
          <Input
            type="number"
            value={String(props.form.displayOrder)}
            onChange={(e) => props.onUpdate("displayOrder", Number(e.target.value) || 0)}
          />
        </FormField>
      </LayoutContainer>
    </Drawer>
  );
}
