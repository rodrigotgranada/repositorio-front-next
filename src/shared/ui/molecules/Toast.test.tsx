import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toast } from "./Toast";

describe("Toast", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders floating notification with status badge, message and dismiss button", async () => {
    const user = userEvent.setup();
    const onDismiss = jest.fn();

    render(<Toast message="Salvo com sucesso!" type="success" onDismiss={onDismiss} />);
    const container = screen.getByLabelText("Notificacao");
    expect(container.className).toContain("fixed");
    expect(screen.getByText("Sucesso")).toBeInTheDocument();
    expect(screen.getByText("Salvo com sucesso!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fechar notificacao" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("auto-dismisses after timeout when autoHideMs is configured", () => {
    jest.useFakeTimers();
    const onDismiss = jest.fn();

    render(<Toast message="Aviso rapido" type="info" autoHideMs={3000} onDismiss={onDismiss} />);
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
