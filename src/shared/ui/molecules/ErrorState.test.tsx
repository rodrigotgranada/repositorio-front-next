import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ErrorState } from "./ErrorState";

describe("ErrorState", () => {
  it("renders error message and triggers retry callback", async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();

    render(<ErrorState message="Tempo limite excedido" onRetry={onRetry} />);

    expect(screen.getByText("Tempo limite excedido")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
