import { act, renderHook } from "@testing-library/react";
import { useCaseStudyGallery } from "./useCaseStudyGallery";

describe("useCaseStudyGallery", () => {
  it("sorts gallery items and manages lightbox open/close state", () => {
    const { result } = renderHook(() =>
      useCaseStudyGallery([
        { imageUrl: "https://cdn.example.com/2.png", caption: "Segundo", displayOrder: 2 },
        { imageUrl: "https://cdn.example.com/1.png", caption: "Primeiro", displayOrder: 1 },
      ])
    );

    expect(result.current.items[0].caption).toBe("Primeiro");
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.openAt(1));
    expect(result.current.isOpen).toBe(true);
    expect(result.current.activeIndex).toBe(1);

    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
  });
});
