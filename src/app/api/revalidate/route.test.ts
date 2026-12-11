/** @jest-environment node */

jest.mock("next/cache", () => ({
  revalidateTag: jest.fn(),
  revalidatePath: jest.fn(),
}));

import { revalidatePath, revalidateTag } from "next/cache";
import { POST } from "./route";

describe("POST /api/revalidate", () => {
  const originalSecret = process.env.REVALIDATE_SECRET;

  beforeEach(() => {
    process.env.REVALIDATE_SECRET = "super-secret-token";
    jest.clearAllMocks();
  });

  afterEach(() => {
    process.env.REVALIDATE_SECRET = originalSecret;
  });

  it("rejects unauthorized requests with 401", async () => {
    const request = new Request("http://localhost:3000/api/revalidate", {
      method: "POST",
      headers: { "x-revalidate-secret": "wrong" },
    });

    const response = await POST(request);
    expect(response.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("revalidates default tags and routes when secret matches header", async () => {
    const request = new Request("http://localhost:3000/api/revalidate", {
      method: "POST",
      headers: { "x-revalidate-secret": "super-secret-token" },
    });

    const response = await POST(request);
    const payload = (await response.json()) as { revalidated: boolean; tags: string[]; paths: string[] };

    expect(response.status).toBe(200);
    expect(payload.revalidated).toBe(true);
    expect(revalidateTag).toHaveBeenCalledWith("site-config", { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith("profile", { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith("experiences", { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith("projects", { expire: 0 });
    expect(revalidatePath).toHaveBeenCalledWith("/projetos/[slug]", "page");
  });

  it("supports Bearer auth and custom tags/paths", async () => {
    const request = new Request("http://localhost:3000/api/revalidate", {
      method: "POST",
      headers: {
        authorization: "Bearer super-secret-token",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        tags: ["project-ec-pelotas"],
        paths: ["/projetos/ec-pelotas"],
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("project-ec-pelotas", { expire: 0 });
    expect(revalidatePath).toHaveBeenCalledWith("/projetos/ec-pelotas");
  });
});
