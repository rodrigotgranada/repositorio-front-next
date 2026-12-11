import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders label and handles click", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Salvar</Button>);

    const btn = screen.getByRole("button", { name: "Salvar" });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables button and shows spinner when isLoading is true", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(
      <Button isLoading onClick={onClick}>
        Salvando
      </Button>
    );

    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toBeInTheDocument();

    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports danger-ghost icon-only variant for subtle row actions", async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<Button variant="danger-ghost" size="sm" iconOnly ariaLabel="Remover item" onClick={onClick} />);

    const btn = screen.getByRole("button", { name: "Remover item" });
    expect(btn.className).toContain("hover:text-danger");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
