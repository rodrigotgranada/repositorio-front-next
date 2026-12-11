import { z } from "zod";
import { AUTH_CONSTANTS } from "../constants/auth.constants";

export const loginFormSchema = z.object({
  email: z.string().trim().email(AUTH_CONSTANTS.validation.emailInvalid),
  password: z.string().min(6, AUTH_CONSTANTS.validation.passwordMin).max(160),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;
