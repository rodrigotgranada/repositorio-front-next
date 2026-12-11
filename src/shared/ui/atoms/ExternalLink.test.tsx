import { render, screen } from "@testing-library/react";
import { ExternalLink } from "./ExternalLink";

describe("ExternalLink", () => {
  it("renders safe external link with noopener noreferrer", () => {
    render(<ExternalLink href="https://github.com/rodrigo">GitHub</ExternalLink>);

    const link = screen.getByRole("link", { name: "GitHub" });
    expect(link).toHaveAttribute("href", "https://github.com/rodrigo");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("blocks unsafe or blob URLs by rendering nothing", () => {
    const { container } = render(
      <ExternalLink href="blob:http://localhost:3000/abc">Bloqueado</ExternalLink>
    );
    expect(container.firstChild).toBeNull();
  });
});
