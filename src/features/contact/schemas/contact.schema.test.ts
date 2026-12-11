import { contactFormSchema } from "./contact.schema";

describe("contactFormSchema", () => {
  it("validates valid contact payload", () => {
    const parsed = contactFormSchema.safeParse({
      senderName: "Maria Oliveira",
      senderEmail: "maria@empresa.com",
      subject: "Vaga Backend Java",
      message: "Ola Rodrigo, gostariamos de conversar sobre arquitetura Quarkus.",
      website: "",
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects invalid email and short message", () => {
    const parsed = contactFormSchema.safeParse({
      senderName: "A",
      senderEmail: "invalido",
      subject: "Oi",
      message: "Curta",
    });

    expect(parsed.success).toBe(false);
  });
});
