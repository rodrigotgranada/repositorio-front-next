import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { submitPublicContact } from "../services/contact.service";
import { ContactFormView } from "./ContactFormView";

jest.mock("../services/contact.service", () => ({
  submitPublicContact: jest.fn(),
}));

describe("ContactFormView", () => {
  const mockedSubmit = submitPublicContact as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows Zod validation errors on invalid submission", async () => {
    const user = userEvent.setup();
    render(<ContactFormView />);

    await user.click(screen.getByRole("button", { name: CONTACT_CONSTANTS.submitLabel }));

    expect(await screen.findByText(CONTACT_CONSTANTS.validation.senderNameMin)).toBeInTheDocument();
    expect(mockedSubmit).not.toHaveBeenCalled();
  });

  it("submits valid contact form and displays success toast", async () => {
    const user = userEvent.setup();
    mockedSubmit.mockResolvedValueOnce({
      id: "msg-1",
      status: "RECEIVED",
      createdAt: "2026-01-01T00:00:00Z",
    });

    render(<ContactFormView />);

    await user.type(screen.getByLabelText(/Seu nome/), "Joao Silva");
    await user.type(screen.getByLabelText(/Seu e-mail/), "joao@empresa.com");
    await user.type(screen.getByLabelText(/Assunto/), "Arquitetura Quarkus");
    await user.type(
      screen.getByLabelText(/Mensagem/),
      "Gostaria de agendar uma reuniao tecnica nesta semana."
    );
    await user.click(screen.getByRole("button", { name: CONTACT_CONSTANTS.submitLabel }));

    await waitFor(() => {
      expect(mockedSubmit).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(CONTACT_CONSTANTS.successMessage)).toBeInTheDocument();
  });
});
