"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, registerUnauthorizedHandler } from "@/shared/services/api";
import { useAuthStore, type AuthUser } from "@/shared/stores/useAuthStore";

const LOGIN_ROUTE = "/autenticacao";
const REFRESH_INTERVAL_MS = 30 * 60 * 1000;

interface RefreshSessionResponse {
  accessToken: string;
  user: AuthUser;
}

function isAuthRejection(error: unknown): boolean {
  if (!axios.isAxiosError(error)) {
    return false;
  }
  const status = error.response?.status;
  return status === 401 || status === 403;
}

export function useAdminSession() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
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

    const refreshQuietly = () =>
      api
        .post<RefreshSessionResponse>("/admin/account/refresh")
        .then((res) => {
          if (!active) {
            return;
          }
          if (res.data?.accessToken && res.data?.user) {
            setSession(res.data.accessToken, res.data.user);
          }
          setIsVerified(true);
        })
        .catch((err: unknown) => {
          if (!active) {
            return;
          }
          if (isAuthRejection(err)) {
            clearSession();
            router.replace(LOGIN_ROUTE);
            return;
          }
          // Mantem sessao ativa durante cold starts ou oscilações momentaneas de rede
          setIsVerified(true);
        });

    void refreshQuietly();
    const timer = setInterval(() => {
      void refreshQuietly();
    }, REFRESH_INTERVAL_MS);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [accessToken, clearSession, router, setSession]);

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
