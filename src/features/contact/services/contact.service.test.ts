import { api } from "@/shared/services/api";
import { submitPublicContact } from "./contact.service";

jest.mock("@/shared/services/api", () => ({
  api: {
    post: jest.fn(),
  },
}));

describe("contact.service", () => {
  it("submits payload to /public/contact", async () => {
    const mockedPost = api.post as jest.Mock;
    mockedPost.mockResolvedValueOnce({
      data: { id: "msg-1", status: "RECEIVED", createdAt: "2026-01-01T00:00:00Z" },
    });

    const result = await submitPublicContact({
      senderName: "Ana",
      senderEmail: "ana@example.com",
      subject: "Projeto",
      message: "Mensagem detalhada do projeto.",
    });

    expect(mockedPost).toHaveBeenCalledWith("/public/contact", {
      senderName: "Ana",
      senderEmail: "ana@example.com",
      subject: "Projeto",
      message: "Mensagem detalhada do projeto.",
    });
    expect(result.status).toBe("RECEIVED");
  });
});
