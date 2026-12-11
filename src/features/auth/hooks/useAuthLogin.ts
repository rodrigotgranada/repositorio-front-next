"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import { AUTH_CONSTANTS } from "../constants/auth.constants";
import { loginFormSchema, type LoginFormValues } from "../schemas/auth.schema";
import { loginWithGoogleToken, loginWithPassword } from "../services/auth.service";
import {
  isFirebaseGoogleConfigured,
  signInWithGooglePopup,
} from "../services/firebase-client.service";

const GESTAO_HOME = "/gestao";

function resolveGoogleErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error) && error.response?.status === 403) {
    return AUTH_CONSTANTS.errors.googleForbidden;
  }
  if (error instanceof Error && error.message.includes("popup-closed-by-user")) {
    return AUTH_CONSTANTS.errors.googlePopupClosed;
  }
  return AUTH_CONSTANTS.errors.googleGeneric;
}

export function useAuthLogin() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const setSession = useAuthStore((state) => state.setSession);
  const [errorMessage, setErrorMessage] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const googleConfigured = isFirebaseGoogleConfigured();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (accessToken) {
      router.replace(GESTAO_HOME);
    }
  }, [accessToken, router]);

  const handlePasswordSubmit = form.handleSubmit(async (values) => {
    setErrorMessage("");
    try {
      const response = await loginWithPassword(values);
      setSession(response.accessToken, response.user);
      router.push(GESTAO_HOME);
    } catch {
      setErrorMessage(AUTH_CONSTANTS.errors.invalidCredentials);
    }
  });

  const handleGoogleLogin = async () => {
    setErrorMessage("");
    setIsGoogleLoading(true);
    try {
      const idToken = await signInWithGooglePopup();
      const response = await loginWithGoogleToken(idToken);
      setSession(response.accessToken, response.user);
      router.push(GESTAO_HOME);
    } catch (error) {
      setErrorMessage(resolveGoogleErrorMessage(error));
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const dismissError = () => setErrorMessage("");

  return {
    register: form.register,
    errors: form.formState.errors,
    isBusy: form.formState.isSubmitting || isGoogleLoading,
    isSubmitting: form.formState.isSubmitting,
    isGoogleLoading,
    googleConfigured,
    errorMessage,
    handlePasswordSubmit,
    handleGoogleLogin,
    dismissError,
  };
}
