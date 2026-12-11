import { fireEvent, render, screen } from "@testing-library/react";
import { Form } from "./Form";

describe("Form", () => {
  it("renders accessible form and invokes onSubmit", () => {
    const handleSubmit = jest.fn((event) => event.preventDefault());
    render(
      <Form onSubmit={handleSubmit} ariaLabel="Formulario de contato">
        <span>Campos</span>
      </Form>
    );

    const form = screen.getByRole("form", { name: "Formulario de contato" });
    expect(form).toHaveAttribute("novalidate");
    fireEvent.submit(form);
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });
});
