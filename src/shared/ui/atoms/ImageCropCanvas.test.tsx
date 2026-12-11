import { render, screen } from "@testing-library/react";
import { ImageCropCanvas } from "./ImageCropCanvas";

describe("ImageCropCanvas", () => {
  it("renders preview image inside ReactCrop wrapper", () => {
    render(
      <ImageCropCanvas
        src="blob:http://localhost/avatar-preview"
        alt="Editor de Avatar"
        crop={{ unit: "%", x: 10, y: 10, width: 80, height: 80 }}
        aspect={1}
        circularCrop
        onChange={jest.fn()}
        onComplete={jest.fn()}
        onImageLoaded={jest.fn()}
      />
    );

    const viewport = screen.getByTestId("image-crop-viewport");
    expect(viewport.className).not.toContain("items-center");

    const img = screen.getByRole("img", { name: "Editor de Avatar" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "blob:http://localhost/avatar-preview");
    expect(img.style.maxHeight).toBe("min(48vh, 380px)");
  });
});
