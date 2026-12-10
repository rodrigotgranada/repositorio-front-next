import { render, screen } from "@testing-library/react";
import { Input } from "@/shared/ui/atoms/Input";
import { FormField } from "./FormField";

describe("FormField", () => {
  it("renders label, required marker, hint and error message", () => {
    const { rerender } = render(
      <FormField label="Nome" htmlFor="name" hint="Nome completo" required>
        <Input id="name" />
      </FormField>
    );

    expect(screen.getByLabelText("Nome *")).toBeInTheDocument();
    expect(screen.getByText("Nome completo")).toBeInTheDocument();

    rerender(
      <FormField label="Nome" htmlFor="name" error="Campo obrigatorio">
        <Input id="name" hasError />
      </FormField>
    );
    expect(screen.getByText("Campo obrigatorio")).toBeInTheDocument();
  });
});
