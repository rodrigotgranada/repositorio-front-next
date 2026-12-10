import { fireEvent, render, screen } from "@testing-library/react";
import { FileTriggerButton } from "./FileTriggerButton";

describe("FileTriggerButton", () => {
  it("forwards selected file to callback", () => {
    const onFileSelected = jest.fn();
    const { container } = render(
      <FileTriggerButton label="Enviar Imagem" onFileSelected={onFileSelected} />
    );

    expect(screen.getByRole("button", { name: "Enviar Imagem" })).toBeInTheDocument();
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["png"], "cover.png", { type: "image/png" });

    fireEvent.change(fileInput, { target: { files: [file] } });
    expect(onFileSelected).toHaveBeenCalledWith(file);
  });
});
