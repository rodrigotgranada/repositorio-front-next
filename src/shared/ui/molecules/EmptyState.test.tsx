import { render, screen } from "@testing-library/react";
import { Button } from "@/shared/ui/atoms/Button";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders title, description and optional action", () => {
    render(
      <EmptyState
        title="Nenhum projeto publicado"
        description="Cadastre seu primeiro estudo de caso no painel admin."
        action={<Button>Criar projeto</Button>}
      />
    );

    expect(screen.getByRole("heading", { name: "Nenhum projeto publicado" })).toBeInTheDocument();
    expect(
      screen.getByText("Cadastre seu primeiro estudo de caso no painel admin.")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Criar projeto" })).toBeInTheDocument();
  });
});
