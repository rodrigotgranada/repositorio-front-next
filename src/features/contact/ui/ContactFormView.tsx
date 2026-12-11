"use client";

import React from "react";
import { Send } from "lucide-react";
import { Button, Form, Input, LayoutContainer, Textarea } from "@/shared/ui/atoms";
import { FormField, Toast } from "@/shared/ui/molecules";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { useContactForm } from "../hooks/useContactForm";

export function ContactFormView() {
  const { register, errors, isSubmitting, feedback, handleSubmit, dismissFeedback } = useContactForm();

  return (
    <LayoutContainer layout="card" padding="lg" gap="md">
      {feedback ? (
        <Toast message={feedback.message} type={feedback.type} onDismiss={dismissFeedback} />
      ) : null}

      <Form onSubmit={handleSubmit} ariaLabel={CONTACT_CONSTANTS.formAriaLabel}>
        <LayoutContainer layout="grid-2" gap="md">
          <FormField
            label={CONTACT_CONSTANTS.fields.senderName.label}
            htmlFor="contact-sender-name"
            error={errors.senderName?.message}
            required
          >
            <Input
              id="contact-sender-name"
              placeholder={CONTACT_CONSTANTS.fields.senderName.placeholder}
              hasError={Boolean(errors.senderName)}
              disabled={isSubmitting}
              {...register("senderName")}
            />
          </FormField>

          <FormField
            label={CONTACT_CONSTANTS.fields.senderEmail.label}
            htmlFor="contact-sender-email"
            error={errors.senderEmail?.message}
            required
          >
            <Input
              id="contact-sender-email"
              type="email"
              placeholder={CONTACT_CONSTANTS.fields.senderEmail.placeholder}
              hasError={Boolean(errors.senderEmail)}
              disabled={isSubmitting}
              {...register("senderEmail")}
            />
          </FormField>
        </LayoutContainer>

        <FormField
          label={CONTACT_CONSTANTS.fields.subject.label}
          htmlFor="contact-subject"
          error={errors.subject?.message}
          required
        >
          <Input
            id="contact-subject"
            placeholder={CONTACT_CONSTANTS.fields.subject.placeholder}
            hasError={Boolean(errors.subject)}
            disabled={isSubmitting}
            {...register("subject")}
          />
        </FormField>

        <FormField
          label={CONTACT_CONSTANTS.fields.message.label}
          htmlFor="contact-message"
          error={errors.message?.message}
          required
        >
          <Textarea
            id="contact-message"
            rows={5}
            placeholder={CONTACT_CONSTANTS.fields.message.placeholder}
            hasError={Boolean(errors.message)}
            disabled={isSubmitting}
            {...register("message")}
          />
        </FormField>

        <LayoutContainer visibility="sr-only" ariaHidden>
          <FormField label={CONTACT_CONSTANTS.fields.website.label} htmlFor="contact-website">
            <Input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} />
          </FormField>
        </LayoutContainer>

        <LayoutContainer layout="row" justify="end">
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            leftIcon={<Send size={16} />}
          >
            {isSubmitting ? CONTACT_CONSTANTS.submittingLabel : CONTACT_CONSTANTS.submitLabel}
          </Button>
        </LayoutContainer>
      </Form>
    </LayoutContainer>
  );
}
