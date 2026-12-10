import { render, screen } from "@testing-library/react";
import { PUBLIC_FOOTER_CONSTANTS } from "./PublicFooter.constants";
import { PublicFooter } from "./PublicFooter";

describe("PublicFooter", () => {
  it("renders copyright year and stack note", () => {
    render(<PublicFooter year={2026} />);

    expect(screen.getByText(`© 2026 ${PUBLIC_FOOTER_CONSTANTS.rightsPrefix}`)).toBeInTheDocument();
    expect(screen.getByText(PUBLIC_FOOTER_CONSTANTS.stackNote)).toBeInTheDocument();
  });
});
