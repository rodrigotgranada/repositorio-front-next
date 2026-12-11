import { render, screen } from "@testing-library/react";
import { PdfPreview } from "./PdfPreview";

describe("PdfPreview", () => {
  it("renders iframe for safe relative or https PDF URLs and blocks blob URLs", () => {
    const { rerender } = render(
      <PdfPreview src="/public/media/curriculo.pdf" title="Previa PDF" />
    );

    const frame = screen.getByTitle("Previa PDF");
    expect(frame.tagName).toBe("IFRAME");
    expect(frame).toHaveAttribute("src", expect.stringContaining("/public/media/curriculo.pdf"));

    rerender(<PdfPreview src="blob:http://localhost/123" title="Previa PDF" />);
    expect(screen.queryByTitle("Previa PDF")).not.toBeInTheDocument();
  });
});
