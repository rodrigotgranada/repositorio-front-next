import type { AvailabilityStatus } from "@/shared/types";
import type { BadgeTone } from "@/shared/ui/atoms/Badge";

export const PORTFOLIO_CONSTANTS = {
  fallbackName: "Rodrigo Granada",
  fallbackHeadline: "Engenheiro de Software Java & Next.js",
  fallbackPitch:
    "Construo arquiteturas enxutas e escalaveis em Java 21, Quarkus 3, PostgreSQL e Next.js.",
  avatarAltSuffix: "Foto de perfil",
  avatarFallback: "Foto indisponivel",
  ctaProjects: "Explorar Projetos",
  ctaAbout: "Sobre & Trajetoria",
  ctaContact: "Entrar em Contato",
  resumeLabel: "Baixar Curriculo PDF",
  githubLabel: "GitHub",
  linkedinLabel: "LinkedIn",
  whatsappLabel: "WhatsApp",
  instagramLabel: "Instagram",
  twitterLabel: "Twitter / X",
  featuredEyebrow: "Selecao",
  featuredTitle: "Projetos em Destaque",
  featuredSubtitle: "Estudos de caso arquiteturais com foco em producao e trade-offs reais.",
  viewAllProjects: "Ver todos os projetos",
  emptyProjectsTitle: "Projetos em publicacao",
  emptyProjectsDescription: "Novos estudos de caso serao publicados aqui pelo painel admin.",
  contactCtaEyebrow: "Contato",
  contactCtaTitle: "Vamos conversar sobre seu projeto ou equipe?",
  contactCtaSubtitle:
    "Envie uma mensagem qualificada ou consulte meus canais diretos para oportunidades e consultoria.",
  availabilityLabels: {
    OPEN_TO_WORK: "Disponivel para oportunidades",
    FREELANCE: "Disponivel para freelas e consultoria",
    EMPLOYED_OPEN: "Aberto a novas conexoes",
    UNAVAILABLE: "Indisponivel no momento",
  } satisfies Record<AvailabilityStatus, string>,
  availabilityTones: {
    OPEN_TO_WORK: "success",
    FREELANCE: "primary",
    EMPLOYED_OPEN: "warning",
    UNAVAILABLE: "neutral",
  } satisfies Record<AvailabilityStatus, BadgeTone>,
} as const;
