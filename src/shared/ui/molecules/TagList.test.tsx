import { render, screen } from "@testing-library/react";
import { TagList } from "./TagList";

describe("TagList", () => {
  it("renders nothing when tags array is empty", () => {
    const { container } = render(<TagList tags={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("truncates beyond maxVisible and shows overflow badge", () => {
    render(<TagList tags={["Java 21", "Quarkus", "Next.js", "PostgreSQL"]} maxVisible={2} />);

    expect(screen.getByText("Java 21")).toBeInTheDocument();
    expect(screen.getByText("Quarkus")).toBeInTheDocument();
    expect(screen.queryByText("Next.js")).not.toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
  });
});
