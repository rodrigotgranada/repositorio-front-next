"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { contactFormSchema, type ContactFormValues } from "../schemas/contact.schema";
import { submitPublicContact } from "../services/contact.service";

export type ContactFeedbackState = {
  type: "success" | "error";
  message: string;
} | null;

const INITIAL_VALUES: ContactFormValues = {
  senderName: "",
  senderEmail: "",
  subject: "",
  message: "",
  website: "",
};

export function useContactForm() {
  const [feedback, setFeedback] = useState<ContactFeedbackState>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: INITIAL_VALUES,
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setFeedback(null);
    try {
      await submitPublicContact(values);
      form.reset(INITIAL_VALUES);
      setFeedback({ type: "success", message: CONTACT_CONSTANTS.successMessage });
    } catch {
      setFeedback({ type: "error", message: CONTACT_CONSTANTS.errorMessage });
    }
  });

  const dismissFeedback = () => {
    setFeedback(null);
  };

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    feedback,
    handleSubmit,
    dismissFeedback,
  };
}
