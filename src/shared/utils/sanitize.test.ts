import {
  extractMediaFileName,
  isBlobUrl,
  isLocalMediaUrl,
  isValidSafeUrl,
  resolveMediaDownloadUrl,
  resolveMediaSrc,
} from "./sanitize";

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

  it("identifies local and dynamic backend media URLs for unoptimized preview", () => {
    expect(isLocalMediaUrl("http://localhost:8080/public/media/a.png")).toBe(true);
    expect(isLocalMediaUrl("http://127.0.0.1:8080/file.png")).toBe(true);
    expect(isLocalMediaUrl("https://api.prod.com/public/media/a.png")).toBe(true);
    expect(isLocalMediaUrl("https://storage.googleapis.com/bucket/avatar.png")).toBe(false);
    expect(isLocalMediaUrl(null)).toBe(false);
  });

  it("builds attachment download URLs and extracts clean file names", () => {
    expect(resolveMediaDownloadUrl("/public/media/RodrigoGranadaIn.pdf", "http://localhost:8080")).toBe(
      "http://localhost:8080/public/media/RodrigoGranadaIn.pdf?download=1"
    );
    expect(resolveMediaDownloadUrl("https://cdn.example.com/RodrigoGranadaIn.pdf")).toBe(
      "https://cdn.example.com/RodrigoGranadaIn.pdf"
    );
    expect(extractMediaFileName("/public/media/RodrigoGranadaIn.pdf?download=1")).toBe(
      "RodrigoGranadaIn.pdf"
    );
    expect(
      extractMediaFileName(
        "https://firebasestorage.googleapis.com/v0/b/proj/o/portfolio%2FRodrigoGranadaIn.pdf?alt=media"
      )
    ).toBe("RodrigoGranadaIn.pdf");
  });
});
