import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { useAdminMessages } from "../hooks/useAdminMessages";
import { GestaoMessagesPage } from "./GestaoMessagesPage";

jest.mock("../hooks/useAdminMessages", () => ({
  useAdminMessages: jest.fn(),
}));

jest.mock("./GestaoShell", () => ({
  GestaoShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe("GestaoMessagesPage", () => {
  it("renders messages and invokes markAsRead and requestDelete", async () => {
    const user = userEvent.setup();
    const markAsRead = jest.fn();
    const requestDelete = jest.fn();
    const msg = {
      id: "m1",
      senderName: "Lucas",
      senderEmail: "lucas@dev.com",
      subject: "Vaga Quarkus",
      message: "Detalhes da vaga",
      read: false,
      emailNotificationStatus: "SENT",
      createdAt: "2026-01-10T10:00:00Z",
      readAt: null,
    };

    (useAdminMessages as jest.Mock).mockReturnValue({
      messages: [msg],
      isLoading: false,
      deleteTarget: null,
      isDeleting: false,
      feedback: null,
      markAsRead,
      requestDelete,
      cancelDelete: jest.fn(),
      confirmDelete: jest.fn(),
      dismissFeedback: jest.fn(),
    });

    render(<GestaoMessagesPage />);

    expect(screen.getByText("Vaga Quarkus")).toBeInTheDocument();
    expect(screen.getByText(ADMIN_CONSTANTS.messages.emailStatusLabels.SENT)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.messages.markReadButton }));
    expect(markAsRead).toHaveBeenCalledWith("m1");

    await user.click(screen.getByRole("button", { name: ADMIN_CONSTANTS.messages.deleteButton }));
    expect(requestDelete).toHaveBeenCalledWith(msg);
  });
});
