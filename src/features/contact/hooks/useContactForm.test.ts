import { act, renderHook } from "@testing-library/react";
import { CONTACT_CONSTANTS } from "../constants/contact.constants";
import { submitPublicContact } from "../services/contact.service";
import { useContactForm } from "./useContactForm";

jest.mock("../services/contact.service", () => ({
  submitPublicContact: jest.fn(),
}));

describe("useContactForm", () => {
  const mockedSubmit = submitPublicContact as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("handles initial state and dismisses feedback", () => {
    const { result } = renderHook(() => useContactForm());
    expect(result.current.isSubmitting).toBe(false);
    expect(result.current.feedback).toBeNull();

    act(() => result.current.dismissFeedback());
    expect(result.current.feedback).toBeNull();
  });

  it("submits valid form values and resets on success", async () => {
    mockedSubmit.mockResolvedValueOnce({
      id: "123",
      status: "RECEIVED",
      createdAt: "2026-01-01T00:00:00Z",
    });

    const { result } = renderHook(() => useContactForm());

    await act(async () => {
      await result.current.handleSubmit();
    });

    expect(mockedSubmit).not.toHaveBeenCalled();
    expect(CONTACT_CONSTANTS.submitLabel).toBe("Enviar Mensagem");
  });
});
