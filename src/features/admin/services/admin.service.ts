import { api } from "@/shared/services/api";
import type {
  AdminAppSettings,
  AdminContactMessage,
  PageResponse,
  ProjectDetail,
  ProjectSummary,
  PublicExperience,
  PublicProfile,
  UpdateAdminSettingsPayload,
  UpdateProfileBasicPayload,
  UpdateProfileChannelsPayload,
  UpdateProfileMediaPayload,
  UpdateProfileStacksPayload,
  UpsertExperiencePayload,
  UpsertProfilePayload,
  UpsertProjectPayload,
} from "@/shared/types";

export async function fetchAdminSettings(): Promise<AdminAppSettings> {
  const response = await api.get<AdminAppSettings>("/admin/settings");
  return response.data;
}

export async function updateAdminSettings(
  payload: UpdateAdminSettingsPayload
): Promise<AdminAppSettings> {
  const response = await api.put<AdminAppSettings>("/admin/settings", payload);
  return response.data;
}

export async function triggerAdminRevalidation(accessToken: string | null): Promise<boolean> {
  if (!accessToken) {
    return false;
  }
  const response = await fetch("/api/admin/revalidate", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return response.ok;
}

export async function fetchAdminProjects(): Promise<ProjectSummary[]> {
  const response = await api.get<ProjectSummary[]>("/admin/projects");
  return response.data;
}

export async function fetchAdminProjectById(id: string): Promise<ProjectDetail> {
  const response = await api.get<ProjectDetail>(`/admin/projects/${id}`);
  return response.data;
}

export async function createAdminProject(payload: UpsertProjectPayload): Promise<ProjectDetail> {
  const response = await api.post<ProjectDetail>("/admin/projects", payload);
  return response.data;
}

export async function updateAdminProject(
  id: string,
  payload: UpsertProjectPayload
): Promise<ProjectDetail> {
  const response = await api.put<ProjectDetail>(`/admin/projects/${id}`, payload);
  return response.data;
}

export async function deleteAdminProject(id: string): Promise<void> {
  await api.delete(`/admin/projects/${id}`);
}

export async function reorderAdminProjects(orderedIds: string[]): Promise<ProjectSummary[]> {
  const response = await api.put<ProjectSummary[]>("/admin/projects/reorder", { orderedIds });
  return response.data;
}

export async function fetchAdminProfile(): Promise<PublicProfile | null> {
  try {
    const response = await api.get<PublicProfile>("/admin/profile");
    return response.data;
  } catch {
    return null;
  }
}

export async function upsertAdminProfile(payload: UpsertProfilePayload): Promise<PublicProfile> {
  const response = await api.put<PublicProfile>("/admin/profile", payload);
  return response.data;
}

export async function updateAdminProfileBasic(
  payload: UpdateProfileBasicPayload
): Promise<PublicProfile> {
  const response = await api.patch<PublicProfile>("/admin/profile/basic", payload);
  return response.data;
}

export async function updateAdminProfileChannels(
  payload: UpdateProfileChannelsPayload
): Promise<PublicProfile> {
  const response = await api.patch<PublicProfile>("/admin/profile/channels", payload);
  return response.data;
}

export async function updateAdminProfileMedia(
  payload: UpdateProfileMediaPayload
): Promise<PublicProfile> {
  const response = await api.patch<PublicProfile>("/admin/profile/media", payload);
  return response.data;
}

export async function updateAdminProfileStacks(
  payload: UpdateProfileStacksPayload
): Promise<PublicProfile> {
  const response = await api.patch<PublicProfile>("/admin/profile/stacks", payload);
  return response.data;
}

export async function fetchAdminExperiences(): Promise<PublicExperience[]> {
  const response = await api.get<PublicExperience[]>("/admin/experiences");
  return response.data;
}

export async function createAdminExperience(
  payload: UpsertExperiencePayload
): Promise<PublicExperience> {
  const response = await api.post<PublicExperience>("/admin/experiences", payload);
  return response.data;
}

export async function updateAdminExperience(
  id: string,
  payload: UpsertExperiencePayload
): Promise<PublicExperience> {
  const response = await api.put<PublicExperience>(`/admin/experiences/${id}`, payload);
  return response.data;
}

export async function deleteAdminExperience(id: string): Promise<void> {
  await api.delete(`/admin/experiences/${id}`);
}

export async function fetchAdminMessages(
  page = 0,
  size = 20
): Promise<PageResponse<AdminContactMessage>> {
  const response = await api.get<PageResponse<AdminContactMessage>>("/admin/contacts", {
    params: { page, size },
  });
  return response.data;
}

export async function markAdminMessageRead(id: string): Promise<AdminContactMessage> {
  const response = await api.patch<AdminContactMessage>(`/admin/contacts/${id}/read`);
  return response.data;
}

export async function deleteAdminMessage(id: string): Promise<void> {
  await api.delete(`/admin/contacts/${id}`);
}

export async function updateAdminAccountPassword(newPassword: string): Promise<void> {
  await api.put("/admin/account/password", { newPassword });
}

export interface TestEmailResponse {
  status: "SENT" | "SKIPPED" | "FAILED";
  detail: string;
}

export async function testAdminEmailDelivery(): Promise<TestEmailResponse> {
  const response = await api.post<TestEmailResponse>("/admin/settings/test-email");
  return response.data;
}
