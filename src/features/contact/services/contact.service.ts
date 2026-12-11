import { api } from "@/shared/services/api";
import type { ContactSubmittedResponse, SubmitContactPayload } from "@/shared/types";

export async function submitPublicContact(
  payload: SubmitContactPayload
): Promise<ContactSubmittedResponse> {
  const response = await api.post<ContactSubmittedResponse>("/public/contact", payload);
  return response.data;
}
