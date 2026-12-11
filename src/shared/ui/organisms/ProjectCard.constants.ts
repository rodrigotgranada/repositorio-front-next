import type { ProjectStatus } from "@/shared/types";
import type { BadgeTone } from "@/shared/ui/atoms/Badge";

export const PROJECT_CARD_CONSTANTS = {
  featuredBadge: "Destaque",
  caseStudyAction: "Ver Estudo de Caso",
  demoAction: "Demo",
  repositoryAction: "Codigo",
  privateRepoBadge: "Repositorio Privado",
  privateRepoDefaultNote: "Codigo institucional privado sob NDA.",
  coverFallbackText: "Capa do projeto indisponivel",
  statusLabels: {
    IN_PRODUCTION: "Em Producao",
    IN_DEVELOPMENT: "Em Desenvolvimento",
    ARCHIVED: "Arquivado",
  } satisfies Record<ProjectStatus, string>,
  statusTones: {
    IN_PRODUCTION: "success",
    IN_DEVELOPMENT: "warning",
    ARCHIVED: "neutral",
  } satisfies Record<ProjectStatus, BadgeTone>,
} as const;
