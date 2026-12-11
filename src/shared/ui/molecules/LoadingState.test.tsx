import { render, screen } from "@testing-library/react";
import { LoadingState } from "./LoadingState";

describe("LoadingState", () => {
  it("renders spinner status and accessible loading label", () => {
    render(<LoadingState label="Carregando projetos..." />);

    expect(screen.getByRole("status", { name: "Carregando projetos..." })).toBeInTheDocument();
    expect(screen.getByText("Carregando projetos...")).toBeInTheDocument();
  });
});
