export const AUTH_CONSTANTS = {
  eyebrow: "Acesso Restrito",
  pageTitle: "Autenticacao Administrativa",
  pageSubtitle: "Entre com sua conta Google autorizada ou utilize seu acesso administrativo.",
  formAriaLabel: "Formulario de login administrativo",
  googleSectionTitle: "Conta Google Autorizada",
  googleButtonLabel: "Entrar com Google",
  googleLoadingLabel: "Validando conta Google...",
  googleUnavailableHint:
    "Login Google aguardando configuracao das variaveis NEXT_PUBLIC_FIREBASE_*.",
  dividerText: "ou acesse com e-mail e senha",
  submitLabel: "Entrar com E-mail",
  submittingLabel: "Autenticando...",
  backToPortfolioLabel: "Voltar ao portfolio",
  errors: {
    invalidCredentials: "E-mail ou senha invalidos.",
    googleForbidden: "Esta conta Google nao possui permissao de acesso ao painel.",
    googleGeneric: "Nao foi possivel concluir a autenticacao com o Google.",
    googlePopupClosed: "Autenticacao Google cancelada antes da conclusao.",
  },
  fields: {
    email: { label: "E-mail administrativo", placeholder: "seu-email@dominio.com" },
    password: { label: "Senha", placeholder: "Digite sua senha" },
  },
  validation: {
    emailInvalid: "Informe um e-mail valido.",
    passwordMin: "A senha deve conter pelo menos 6 caracteres.",
  },
} as const;
