import { DEFAULT_SITE_CONFIG } from "@/shared/types";
import {
  fetchPublicExperiences,
  fetchPublicProfile,
  fetchPublicProjectBySlug,
  fetchPublicProjects,
  fetchPublicSiteConfig,
  PUBLIC_REVALIDATE_SECONDS,
} from "./public-api";

describe("public-api", () => {
  const originalFetch = global.fetch;
  const originalApiUrl = process.env.NEXT_PUBLIC_API_URL;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "https://api.example.com/";
  });

  afterEach(() => {
    global.fetch = originalFetch;
    process.env.NEXT_PUBLIC_API_URL = originalApiUrl;
    jest.restoreAllMocks();
  });

  it("fetches site config with ISR revalidate and falls back on network error", async () => {
    const customConfig = {
      projectsEnabled: false,
      aboutEnabled: true,
      experiencesEnabled: false,
      contactEnabled: true,
      adminLinkEnabled: false,
    };
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => customConfig,
    } as Response);

    const config = await fetchPublicSiteConfig();
    expect(config).toEqual(customConfig);
    expect(global.fetch).toHaveBeenCalledWith("https://api.example.com/public/site-config", {
      next: { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["site-config"] },
    });

    global.fetch = jest.fn().mockRejectedValueOnce(new Error("timeout"));
    const fallback = await fetchPublicSiteConfig();
    expect(fallback).toEqual(DEFAULT_SITE_CONFIG);
  });

  it("returns null or empty lists when backend responds 404 or fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false } as Response);

    expect(await fetchPublicProfile()).toBeNull();
    expect(await fetchPublicExperiences()).toEqual([]);
    expect(await fetchPublicProjects()).toEqual([]);
    expect(await fetchPublicProjectBySlug("case-pelotas")).toBeNull();
  });

  it("encodes tag query and slug path parameters safely", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    } as Response);

    await fetchPublicProjects("Java 21");
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.example.com/public/projects?tag=Java%2021",
      expect.any(Object)
    );

    await fetchPublicProjectBySlug("ec pelotas");
    expect(global.fetch).toHaveBeenCalledWith(
      "https://api.example.com/public/projects/ec%20pelotas",
      expect.objectContaining({
        next: { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ["projects", "project-ec pelotas"] },
      })
    );
  });
});
