import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./Drawer";

describe("Drawer", () => {
  it("renders nothing when closed", () => {
    render(
      <Drawer isOpen={false} onClose={jest.fn()} title="Editar">
        Conteudo
      </Drawer>
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders dialog with title, body and close action when open", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(
      <Drawer isOpen onClose={onClose} title="Novo Projeto" footer={<span>Rodape</span>}>
        Formulario
      </Drawer>
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Novo Projeto")).toBeInTheDocument();
    expect(screen.getByText("Formulario")).toBeInTheDocument();
    expect(screen.getByText("Rodape")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fechar painel" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
