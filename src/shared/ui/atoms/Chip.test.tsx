import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders label and calls onRemove when remove button is clicked", async () => {
    const user = userEvent.setup();
    const onRemove = jest.fn();

    render(<Chip label="Quarkus 3" removeAriaLabel="Remover Quarkus 3" onRemove={onRemove} />);
    expect(screen.getByText("Quarkus 3")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Remover Quarkus 3" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
