import { buildPersonJsonLd, buildProjectJsonLd, resolveSiteUrl } from "./seo";

describe("seo utils", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://rodrigo-granada.vercel.app/";
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
  });

  it("normalizes NEXT_PUBLIC_SITE_URL and builds Person JSON-LD", () => {
    expect(resolveSiteUrl()).toBe("https://rodrigo-granada.vercel.app");

    const schema = buildPersonJsonLd(null);
    expect(schema["@type"]).toBe("Person");
    expect(schema.url).toBe("https://rodrigo-granada.vercel.app");
  });

  it("builds CreativeWork JSON-LD for case studies", () => {
    const schema = buildProjectJsonLd({
      id: "1",
      title: "Portal EC Pelotas",
      slug: "ec-pelotas",
      summary: "Portal oficial",
      status: "IN_PRODUCTION",
      featured: true,
      published: true,
      coverImageUrl: null,
      liveUrl: null,
      repositoryUrl: null,
      repositoryPrivate: true,
      repositoryNote: null,
      displayOrder: 0,
      tags: ["Java 21", "Next.js"],
      problemStatement: "P",
      architectureDecisions: "A",
      tradeOffs: "T",
      gallery: [],
      createdAt: "2026-01-01T00:00:00Z",
      updatedAt: "2026-02-01T00:00:00Z",
    });

    expect(schema["@type"]).toBe("CreativeWork");
    expect(schema.url).toBe("https://rodrigo-granada.vercel.app/projetos/ec-pelotas");
    expect(schema.keywords).toBe("Java 21, Next.js");
  });
});
