import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Textarea } from "./Textarea";

describe("Textarea", () => {
  it("allows text input and marks aria-invalid when hasError", async () => {
    const user = userEvent.setup();
    render(<Textarea placeholder="Mensagem" hasError />);

    const textarea = screen.getByPlaceholderText("Mensagem");
    expect(textarea).toHaveAttribute("aria-invalid", "true");

    await user.type(textarea, "Ola mundo");
    expect(textarea).toHaveValue("Ola mundo");
  });
});
