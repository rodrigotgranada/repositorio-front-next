import { z } from "zod";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";

export const contactFormSchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, CONTACT_CONSTANTS.validation.senderNameMin)
    .max(120, CONTACT_CONSTANTS.validation.senderNameMax),
  senderEmail: z
    .string()
    .trim()
    .email(CONTACT_CONSTANTS.validation.senderEmailInvalid)
    .max(180),
  subject: z
    .string()
    .trim()
    .min(3, CONTACT_CONSTANTS.validation.subjectMin)
    .max(180, CONTACT_CONSTANTS.validation.subjectMax),
  message: z
    .string()
    .trim()
    .min(10, CONTACT_CONSTANTS.validation.messageMin)
    .max(4000, CONTACT_CONSTANTS.validation.messageMax),
  website: z.string().max(120).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
