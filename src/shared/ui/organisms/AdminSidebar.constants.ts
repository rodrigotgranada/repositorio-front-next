export const ADMIN_SIDEBAR_CONSTANTS = {
  title: "Painel Admin",
  logoutLabel: "Sair",
  backToSiteLabel: "Ver Portfolio",
  backToSiteHref: "/",
  items: [
    { label: "Visao Geral", href: "/admin" },
    { label: "Projetos & Cases", href: "/admin/projetos" },
    { label: "Perfil & Curriculo", href: "/admin/perfil" },
    { label: "Experiencias", href: "/admin/experiencias" },
    { label: "Mensagens", href: "/admin/mensagens" },
  ],
} as const;
