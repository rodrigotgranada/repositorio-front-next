import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toast } from "./Toast";

describe("Toast", () => {
  it("renders status badge, message and dismiss button", async () => {
    const user = userEvent.setup();
    const onDismiss = jest.fn();

    render(<Toast message="Salvo com sucesso!" type="success" onDismiss={onDismiss} />);
    expect(screen.getByText("Sucesso")).toBeInTheDocument();
    expect(screen.getByText("Salvo com sucesso!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fechar notificacao" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
