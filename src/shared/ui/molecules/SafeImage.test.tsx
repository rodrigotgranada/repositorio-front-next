import { fireEvent, render, screen } from "@testing-library/react";
import { SafeImage } from "./SafeImage";

describe("SafeImage", () => {
  it("renders fallback when src is null or blob URL", () => {
    const { rerender } = render(
      <SafeImage src={null} alt="Capa" fallbackText="Sem capa" />
    );
    expect(screen.getByText("Sem capa")).toBeInTheDocument();

    rerender(<SafeImage src="blob:http://localhost:3000/123" alt="Capa" fallbackText="Bloqueada" />);
    expect(screen.getByText("Bloqueada")).toBeInTheDocument();
  });

  it("renders image, falls back cleanly on load error, and retries when src changes", () => {
    const { rerender } = render(
      <SafeImage src="https://cdn.example.com/cover.png" alt="Capa do projeto" />
    );
    const img = screen.getByAltText("Capa do projeto");
    expect(img).toBeInTheDocument();

    fireEvent.error(img);
    expect(screen.getByText("Imagem indisponivel")).toBeInTheDocument();

    rerender(<SafeImage src="/public/media/nova-imagem.png" alt="Capa do projeto" />);
    const updatedImg = screen.getByAltText("Capa do projeto");
    expect(updatedImg).toBeInTheDocument();
  });
});
