import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PUBLIC_CACHE_TAGS } from "@/shared/services/public-api";

const DEFAULT_TAGS = [
  PUBLIC_CACHE_TAGS.siteConfig,
  PUBLIC_CACHE_TAGS.profile,
  PUBLIC_CACHE_TAGS.experiences,
  PUBLIC_CACHE_TAGS.projects,
];

const DEFAULT_PATHS = ["/", "/projetos", "/sobre", "/contato", "/sitemap.xml"];

function resolveApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  return configured.replace(/\/+$/, "");
}

async function verifyAdminAuthorization(authHeader: string | null): Promise<boolean> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  try {
    const response = await fetch(`${resolveApiBaseUrl()}/admin/me`, {
      method: "GET",
      headers: { Authorization: authHeader },
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const isAuthorized = await verifyAdminAuthorization(request.headers.get("authorization"));
  if (!isAuthorized) {
    return NextResponse.json({ error: "Admin authentication required." }, { status: 401 });
  }

  for (const tag of DEFAULT_TAGS) {
    revalidateTag(tag, { expire: 0 });
  }
  for (const path of DEFAULT_PATHS) {
    revalidatePath(path);
  }
  revalidatePath("/projetos/[slug]", "page");

  return NextResponse.json({
    revalidated: true,
    tags: DEFAULT_TAGS,
    paths: DEFAULT_PATHS,
    timestamp: new Date().toISOString(),
  });
}
