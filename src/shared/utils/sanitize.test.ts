import { isBlobUrl, isValidSafeUrl, resolveMediaSrc } from "./sanitize";

describe("sanitize utils", () => {
  it("detects temporary blob URLs", () => {
    expect(isBlobUrl("blob:http://localhost:3000/123")).toBe(true);
    expect(isBlobUrl("https://example.com/a.png")).toBe(false);
    expect(isBlobUrl(null)).toBe(false);
  });

  it("validates safe relative, mailto and http/https URLs", () => {
    expect(isValidSafeUrl("/public/media/avatar.png")).toBe(true);
    expect(isValidSafeUrl("https://cdn.example.com/file.pdf")).toBe(true);
    expect(isValidSafeUrl("mailto:contato@rodrigo.dev")).toBe(true);
    expect(isValidSafeUrl("blob:http://localhost/123")).toBe(false);
    expect(isValidSafeUrl("javascript:alert(1)")).toBe(false);
    expect(isValidSafeUrl("//evil.com/x.png")).toBe(false);
  });

  it("resolves relative media URLs against API base URL", () => {
    expect(resolveMediaSrc("/public/media/a.png", "http://localhost:8080/")).toBe(
      "http://localhost:8080/public/media/a.png"
    );
    expect(resolveMediaSrc("https://cdn.example.com/a.png", "http://localhost:8080")).toBe(
      "https://cdn.example.com/a.png"
    );
    expect(resolveMediaSrc("blob:http://localhost/abc")).toBeNull();
    expect(resolveMediaSrc("mailto:contato@rodrigo.dev")).toBeNull();
  });
});
