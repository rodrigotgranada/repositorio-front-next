import { loginFormSchema } from "./auth.schema";

describe("loginFormSchema", () => {
  it("accepts valid email and password", () => {
    const result = loginFormSchema.safeParse({
      email: "admin@portfolio.dev",
      password: "StrongPassword123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects malformed email and short password", () => {
    const result = loginFormSchema.safeParse({
      email: "invalido",
      password: "123",
    });
    expect(result.success).toBe(false);
  });
});
