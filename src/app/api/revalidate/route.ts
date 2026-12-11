import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { PUBLIC_CACHE_TAGS } from "@/shared/services/public-api";

interface RevalidateBody {
  secret?: unknown;
  tags?: unknown;
  paths?: unknown;
}

const DEFAULT_TAGS = [
  PUBLIC_CACHE_TAGS.siteConfig,
  PUBLIC_CACHE_TAGS.profile,
  PUBLIC_CACHE_TAGS.experiences,
  PUBLIC_CACHE_TAGS.projects,
];

const DEFAULT_PATHS = ["/", "/projetos", "/sobre", "/contato", "/sitemap.xml"];

function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.slice(7).trim() || null;
}

function toStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback;
  }
  const filtered = value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return filtered.length > 0 ? filtered : fallback;
}

async function parseRequestBody(request: Request): Promise<RevalidateBody> {
  try {
    const parsed = (await request.json()) as unknown;
    if (parsed && typeof parsed === "object") {
      return parsed as RevalidateBody;
    }
    return {};
  } catch {
    return {};
  }
}

function extractProvidedSecret(request: Request, body: RevalidateBody): string | null {
  const headerSecret = request.headers.get("x-revalidate-secret")?.trim();
  if (headerSecret) {
    return headerSecret;
  }
  const bearerSecret = extractBearerToken(request.headers.get("authorization"));
  if (bearerSecret) {
    return bearerSecret;
  }
  if (typeof body.secret === "string") {
    return body.secret.trim() || null;
  }
  return null;
}

export async function POST(request: Request) {
  const configuredSecret = process.env.REVALIDATE_SECRET?.trim();
  const body = await parseRequestBody(request);
  const providedSecret = extractProvidedSecret(request, body);

  if (!configuredSecret || providedSecret !== configuredSecret) {
    return NextResponse.json({ error: "Unauthorized revalidation request." }, { status: 401 });
  }

  const tags = toStringArray(body.tags, DEFAULT_TAGS);
  const paths = toStringArray(body.paths, DEFAULT_PATHS);

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
  for (const path of paths) {
    revalidatePath(path);
  }
  revalidatePath("/projetos/[slug]", "page");

  return NextResponse.json({
    revalidated: true,
    tags,
    paths,
    timestamp: new Date().toISOString(),
  });
}
