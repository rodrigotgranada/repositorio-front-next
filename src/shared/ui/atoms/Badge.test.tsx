import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders badge text across tones", () => {
    const { rerender } = render(<Badge>Em Producao</Badge>);
    expect(screen.getByText("Em Producao")).toBeInTheDocument();

    rerender(<Badge tone="success">Publicado</Badge>);
    expect(screen.getByText("Publicado")).toBeInTheDocument();
  });
});
