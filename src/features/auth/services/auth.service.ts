import { api } from "@/shared/services/api";
import type { AuthUser } from "@/shared/stores/useAuthStore";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresAt: string;
  expiresInSeconds: number;
  user: AuthUser;
}

export async function loginWithPassword(payload: LoginPayload): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", payload);
  return response.data;
}

export async function loginWithGoogleToken(idToken: string): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/google", { idToken });
  return response.data;
}

export async function fetchAuthenticatedAdmin(): Promise<AuthUser> {
  const response = await api.get<AuthUser>("/admin/me");
  return response.data;
}
