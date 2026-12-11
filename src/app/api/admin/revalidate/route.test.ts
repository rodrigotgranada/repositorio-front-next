/** @jest-environment node */

jest.mock("next/cache", () => ({
  revalidateTag: jest.fn(),
  revalidatePath: jest.fn(),
}));

import { revalidatePath, revalidateTag } from "next/cache";
import { POST } from "./route";

describe("POST /api/admin/revalidate", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.clearAllMocks();
  });

  it("rejects requests without valid Bearer admin token", async () => {
    const req = new Request("http://localhost:3000/api/admin/revalidate", { method: "POST" });
    const res = await POST(req);
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("revalidates ISR tags and routes when /admin/me succeeds", async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: true } as Response);

    const req = new Request("http://localhost:3000/api/admin/revalidate", {
      method: "POST",
      headers: { authorization: "Bearer valid-jwt" },
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("site-config", { expire: 0 });
    expect(revalidateTag).toHaveBeenCalledWith("projects", { expire: 0 });
    expect(revalidatePath).toHaveBeenCalledWith("/projetos/[slug]", "page");
  });
});
