import { render, screen } from "@testing-library/react";
import { Text } from "./Text";

describe("Text", () => {
  it("renders paragraph and label variants", () => {
    const { rerender } = render(<Text tone="secondary">Descricao</Text>);
    expect(screen.getByText("Descricao").tagName).toBe("P");

    rerender(
      <Text as="label" htmlFor="email">
        E-mail
      </Text>
    );
    const label = screen.getByText("E-mail");
    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveAttribute("for", "email");
  });
});
