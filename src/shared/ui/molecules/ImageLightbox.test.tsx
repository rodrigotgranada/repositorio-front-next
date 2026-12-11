import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ImageLightbox } from "./ImageLightbox";

describe("ImageLightbox", () => {
  const images = [
    { url: "https://cdn.example.com/1.png", caption: "Arquitetura Geral" },
    { url: "https://cdn.example.com/2.png", caption: "Painel Admin" },
  ];

  it("navigates across images and closes cleanly", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();

    render(<ImageLightbox images={images} initialIndex={0} isOpen onClose={onClose} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Arquitetura Geral")).toBeInTheDocument();
    expect(screen.getByText("1 / 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Proxima imagem" }));
    expect(screen.getByText("Painel Admin")).toBeInTheDocument();
    expect(screen.getByText("2 / 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Imagem anterior" }));
    expect(screen.getByText("Arquitetura Geral")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Fechar modal" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
