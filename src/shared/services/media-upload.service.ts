import { api } from "./api";

export interface StoredMediaResponse {
  url: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
}

export async function uploadMediaFile(file: File): Promise<StoredMediaResponse> {
  if (!file || file.size <= 0) {
    throw new Error("Arquivo invalido para upload.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post<StoredMediaResponse>("/admin/media/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}
