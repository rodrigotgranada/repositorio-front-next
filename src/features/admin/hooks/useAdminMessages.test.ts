import { act, renderHook, waitFor } from "@testing-library/react";
import { useAuthStore } from "@/shared/stores/useAuthStore";
import {
  deleteAdminMessage,
  fetchAdminMessages,
  markAdminMessageRead,
} from "../services/admin.service";
import { useAdminMessages } from "./useAdminMessages";

jest.mock("../services/admin.service", () => ({
  fetchAdminMessages: jest.fn(),
  markAdminMessageRead: jest.fn(),
  deleteAdminMessage: jest.fn(),
}));

const MOCK_MSG = {
  id: "m-1",
  senderName: "Maria",
  senderEmail: "maria@empresa.com",
  subject: "Projeto Java",
  message: "Gostaria de conversar sobre consultoria.",
  read: false,
  emailNotificationStatus: "SENT",
  createdAt: "2026-01-01T10:00:00Z",
  readAt: null,
};

describe("useAdminMessages", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.getState().setSession("jwt-admin", {
      id: "1",
      email: "rtgranada@gmail.com",
      name: "Rodrigo",
      role: "ADMIN",
    });
    (fetchAdminMessages as jest.Mock).mockResolvedValue({ items: [MOCK_MSG] });
  });

  it("marks message as read and removes on confirmDelete", async () => {
    (markAdminMessageRead as jest.Mock).mockResolvedValueOnce({ ...MOCK_MSG, read: true });
    (deleteAdminMessage as jest.Mock).mockResolvedValueOnce(undefined);

    const { result } = renderHook(() => useAdminMessages());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    await act(async () => {
      await result.current.markAsRead("m-1");
    });
    expect(result.current.messages[0].read).toBe(true);

    act(() => result.current.requestDelete(result.current.messages[0]));
    await act(async () => {
      await result.current.confirmDelete();
    });
    expect(result.current.messages).toHaveLength(0);
  });
});
