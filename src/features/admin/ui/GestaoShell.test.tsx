import { render, screen } from "@testing-library/react";
import { useAdminSession } from "../hooks/useAdminSession";
import { ADMIN_CONSTANTS } from "../constants/admin.constants";
import { GestaoShell } from "./GestaoShell";

jest.mock("../hooks/useAdminSession", () => ({
  useAdminSession: jest.fn(),
}));

describe("GestaoShell", () => {
  it("renders loading state while session verification is pending", () => {
    (useAdminSession as jest.Mock).mockReturnValue({
      isReady: false,
      user: null,
      logout: jest.fn(),
    });

    render(
      <GestaoShell currentPath="/gestao" title="Painel">
        <span>Conteudo</span>
      </GestaoShell>
    );

    expect(screen.getByText(ADMIN_CONSTANTS.checkingSession)).toBeInTheDocument();
    expect(screen.queryByText("Conteudo")).not.toBeInTheDocument();
  });

  it("renders sidebar and children once authenticated", () => {
    (useAdminSession as jest.Mock).mockReturnValue({
      isReady: true,
      user: { name: "Rodrigo" },
      logout: jest.fn(),
    });

    render(
      <GestaoShell currentPath="/gestao" title="Visao Geral">
        <span>Conteudo Protegido</span>
      </GestaoShell>
    );

    expect(screen.getByRole("complementary", { name: "Menu administrativo" })).toBeInTheDocument();
    expect(screen.getByText("Conteudo Protegido")).toBeInTheDocument();
  });
});
