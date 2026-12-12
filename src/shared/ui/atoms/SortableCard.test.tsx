import { fireEvent, render, screen } from "@testing-library/react";
import { SortableCard } from "./SortableCard";

describe("SortableCard", () => {
  it("renders draggable card with visual drag states and forwards drag events", () => {
    const onDragStart = jest.fn();
    const onDrop = jest.fn();

    render(
      <SortableCard isDragging isDragOver onDragStart={onDragStart} onDrop={onDrop}>
        <span>Projeto Arrastavel</span>
      </SortableCard>
    );

    const card = screen.getByText("Projeto Arrastavel").closest("[draggable='true']") as HTMLElement;
    expect(card).toHaveAttribute("data-dragging", "true");
    expect(card).toHaveAttribute("data-drag-over", "true");

    fireEvent.dragStart(card);
    fireEvent.drop(card);
    expect(onDragStart).toHaveBeenCalledTimes(1);
    expect(onDrop).toHaveBeenCalledTimes(1);
  });
});
