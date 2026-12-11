import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { updateAdminAccountPassword } from "../services/admin.service";
import { useAdminPassword } from "./useAdminPassword";

jest.mock("../services/admin.service", () => ({
  updateAdminAccountPassword: jest.fn(),
}));

const FAKE_EVENT = { preventDefault: jest.fn() } as unknown as FormEvent<HTMLFormElement>;

describe("useAdminPassword", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("validates minimum length and password confirmation mismatch", async () => {
    const { result } = renderHook(() => useAdminPassword());

    act(() => {
      result.current.setNewPassword("123");
      result.current.setConfirmPassword("123");
    });
    await act(async () => {
      await result.current.handleSubmit(FAKE_EVENT);
    });
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.password.tooShortError);

    act(() => {
      result.current.setNewPassword("SenhaForte@2026");
      result.current.setConfirmPassword("Diferente@2026");
    });
    await act(async () => {
      await result.current.handleSubmit(FAKE_EVENT);
    });
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.password.mismatchError);
    expect(updateAdminAccountPassword).not.toHaveBeenCalled();
  });

  it("submits valid password update and clears fields on success", async () => {
    (updateAdminAccountPassword as jest.Mock).mockResolvedValueOnce(undefined);
    const { result } = renderHook(() => useAdminPassword());

    act(() => {
      result.current.setNewPassword("SenhaForte@2026");
      result.current.setConfirmPassword("SenhaForte@2026");
    });
    await act(async () => {
      await result.current.handleSubmit(FAKE_EVENT);
    });

    expect(updateAdminAccountPassword).toHaveBeenCalledWith("SenhaForte@2026");
    expect(result.current.newPassword).toBe("");
    expect(result.current.confirmPassword).toBe("");
    expect(result.current.feedback?.message).toBe(ADMIN_CONSTANTS.profile.password.successMessage);
  });
});
