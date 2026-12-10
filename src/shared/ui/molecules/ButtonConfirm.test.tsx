import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ButtonConfirm } from "./ButtonConfirm";

describe("ButtonConfirm", () => {
  it("opens confirmation modal on click and only runs onConfirm after confirmation", async () => {
    const user = userEvent.setup();
    const onConfirm = jest.fn();

    render(
      <ButtonConfirm
        confirmTitle="Confirmar exclusao"
        confirmDescription="Esta acao nao pode ser desfeita."
        onConfirm={onConfirm}
      >
        Excluir Projeto
      </ButtonConfirm>
    );

    await user.click(screen.getByRole("button", { name: "Excluir Projeto" }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Confirmar" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
