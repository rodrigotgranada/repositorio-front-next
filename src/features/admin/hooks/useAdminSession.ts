"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, registerUnauthorizedHandler } from "@/shared/services/api";
import { useAuthStore } from "@/shared/stores/useAuthStore";

const LOGIN_ROUTE = "/autenticacao";

export function useAdminSession() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      clearSession();
      router.replace(LOGIN_ROUTE);
    });
    return () => registerUnauthorizedHandler(null);
  }, [clearSession, router]);

  useEffect(() => {
    if (!accessToken) {
      router.replace(LOGIN_ROUTE);
      return;
    }

    let active = true;
    api
      .get("/admin/me")
      .then(() => {
        if (active) {
          setIsVerified(true);
        }
      })
      .catch(() => {
        clearSession();
        router.replace(LOGIN_ROUTE);
      });

    return () => {
      active = false;
    };
  }, [accessToken, clearSession, router]);

  const logout = () => {
    clearSession();
    router.replace(LOGIN_ROUTE);
  };

  return {
    isReady: Boolean(accessToken && isVerified),
    accessToken,
    user,
    logout,
  };
}
