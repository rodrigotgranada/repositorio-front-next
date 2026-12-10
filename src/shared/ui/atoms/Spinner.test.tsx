import { render, screen } from "@testing-library/react";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("renders status role with accessible label", () => {
    render(<Spinner label="Processando" />);
    expect(screen.getByRole("status", { name: "Processando" })).toBeInTheDocument();
  });
});
