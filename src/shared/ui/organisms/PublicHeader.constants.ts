import type { PublicSiteConfig } from "@/shared/types";

export interface PublicNavItem {
  label: string;
  href: string;
  moduleKey?: keyof PublicSiteConfig;
}

export const PUBLIC_HEADER_CONSTANTS = {
  brandTitle: "Rodrigo Granada",
  brandHref: "/",
  adminLabel: "Painel Admin",
  adminHref: "/gestao",
  openMenuLabel: "Abrir menu de navegacao",
  closeMenuLabel: "Fechar menu de navegacao",
  links: [
    { label: "Inicio", href: "/" },
    { label: "Projetos", href: "/projetos", moduleKey: "projectsEnabled" },
    { label: "Sobre", href: "/sobre", moduleKey: "aboutEnabled" },
    { label: "Contato", href: "/contato", moduleKey: "contactEnabled" },
  ] satisfies PublicNavItem[],
} as const;
