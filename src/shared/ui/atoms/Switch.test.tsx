import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "./Switch";

describe("Switch", () => {
  it("toggles checked state when clicked", async () => {
    const user = userEvent.setup();
    const onCheckedChange = jest.fn();
    render(<Switch checked={false} onCheckedChange={onCheckedChange} label="Publicado" />);

    const toggle = screen.getByRole("switch", { name: "Publicado" });
    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(toggle);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
