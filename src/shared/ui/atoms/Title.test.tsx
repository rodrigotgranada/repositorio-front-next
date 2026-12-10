import { render, screen } from "@testing-library/react";
import { Title } from "./Title";

describe("Title", () => {
  it("renders heading at specified semantic level", () => {
    render(
      <Title as="h1" size="display">
        Titulo Principal
      </Title>
    );

    const heading = screen.getByRole("heading", { level: 1, name: "Titulo Principal" });
    expect(heading).toBeInTheDocument();
  });
});
