import type { PublicSiteConfig } from "@/shared/types";

export interface NotFoundShortcut {
  label: string;
  href: string;
  moduleKey: keyof PublicSiteConfig;
}

export const NOT_FOUND_FEATURE_CONSTANTS = {
  badge: "Erro 404",
  title: "Pagina nao encontrada",
  subtitle:
    "O endereco solicitado nao existe, foi movido ou corresponde a um modulo temporariamente desativado.",
  hint: "Voce pode retornar para a pagina inicial ou navegar pelos modulos ativos abaixo.",
  backHomeLabel: "Voltar para o inicio",
  shortcutsLabel: "Atalhos disponiveis",
  shortcuts: [
    { label: "Explorar Projetos", href: "/projetos", moduleKey: "projectsEnabled" },
    { label: "Sobre & Trajetoria", href: "/sobre", moduleKey: "aboutEnabled" },
    { label: "Entrar em Contato", href: "/contato", moduleKey: "contactEnabled" },
  ] satisfies NotFoundShortcut[],
} as const;
