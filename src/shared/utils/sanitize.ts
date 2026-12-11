export function isBlobUrl(url: string | null | undefined): boolean {
  if (!url) {
    return false;
  }
  return url.trim().toLowerCase().startsWith("blob:");
}

export function isValidSafeUrl(url: string | null | undefined): boolean {
  if (!url) {
    return false;
  }
  const trimmed = url.trim();
  if (!trimmed || isBlobUrl(trimmed)) {
    return false;
  }
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "mailto:") {
      return parsed.pathname.includes("@") && !/[\r\n]/.test(trimmed);
    }
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isLocalMediaUrl(url: string | null | undefined): boolean {
  if (!url) {
    return false;
  }
  const normalized = url.trim().toLowerCase();
  return (
    normalized.startsWith("http://localhost") ||
    normalized.startsWith("http://127.0.0.1") ||
    normalized.includes("/public/media/")
  );
}

export function resolveMediaSrc(url: string | null | undefined, apiBaseUrl?: string): string | null {
  if (!isValidSafeUrl(url)) {
    return null;
  }
  const trimmed = url!.trim();
  if (trimmed.toLowerCase().startsWith("mailto:")) {
    return null;
  }
  if (!trimmed.startsWith("/")) {
    return trimmed;
  }
  const base = (apiBaseUrl ?? process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
  return base ? `${base}${trimmed}` : trimmed;
}

export function resolveMediaDownloadUrl(url: string | null | undefined, apiBaseUrl?: string): string | null {
  const resolved = resolveMediaSrc(url, apiBaseUrl);
  if (!resolved) {
    return null;
  }
  if (resolved.includes("/public/media/") && !resolved.includes("download=")) {
    const separator = resolved.includes("?") ? "&" : "?";
    return `${resolved}${separator}download=1`;
  }
  return resolved;
}

export function extractMediaFileName(url: string | null | undefined): string | undefined {
  if (!url) {
    return undefined;
  }
  const pathOnly = url.split("?")[0]?.split("#")[0] ?? "";
  const rawName = pathOnly.substring(pathOnly.lastIndexOf("/") + 1);
  if (!rawName) {
    return undefined;
  }
  try {
    const decoded = decodeURIComponent(rawName);
    const segment = decoded.substring(decoded.lastIndexOf("/") + 1).trim();
    return segment || undefined;
  } catch {
    return rawName.trim() || undefined;
  }
}
