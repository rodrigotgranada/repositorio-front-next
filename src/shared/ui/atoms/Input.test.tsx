import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./Input";

describe("Input", () => {
  it("accepts typing and exposes aria-invalid on error", async () => {
    const user = userEvent.setup();
    render(<Input placeholder="Seu e-mail" hasError />);

    const input = screen.getByPlaceholderText("Seu e-mail");
    expect(input).toHaveAttribute("aria-invalid", "true");

    await user.type(input, "dev@portfolio.com");
    expect(input).toHaveValue("dev@portfolio.com");
  });

  it("renders attached domain prefix when prefix prop is provided", async () => {
    const user = userEvent.setup();
    render(<Input prefix="https://instagram.com/" placeholder="seuusuario" />);

    expect(screen.getByText("https://instagram.com/")).toBeInTheDocument();
    const input = screen.getByPlaceholderText("seuusuario");
    await user.type(input, "rtgranada");
    expect(input).toHaveValue("rtgranada");
  });
});
