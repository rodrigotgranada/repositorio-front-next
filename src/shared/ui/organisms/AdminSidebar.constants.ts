export const ADMIN_SIDEBAR_CONSTANTS = {
  title: "Gestao",
  logoutLabel: "Sair",
  backToSiteLabel: "Ver Portfolio",
  backToSiteHref: "/",
  profileHref: "/gestao/perfil",
  defaultPath: "/gestao",
  items: [
    { label: "Visao Geral", href: "/gestao" },
    { label: "Projetos & Cases", href: "/gestao/projetos" },
    { label: "Perfil & Curriculo", href: "/gestao/perfil" },
    { label: "Experiencias", href: "/gestao/experiencias" },
    { label: "Mensagens", href: "/gestao/mensagens" },
  ],
} as const;
