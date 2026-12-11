import type { ProjectStatus } from "@/shared/types";
import type { BadgeTone } from "@/shared/ui/atoms";

export const PROJECTS_FEATURE_CONSTANTS = {
  catalogEyebrow: "Portfolio Tecnico",
  catalogTitle: "Projetos & Estudos de Caso",
  catalogSubtitle: "Sistemas em producao, decisoes arquiteturais e trade-offs documentados.",
  searchPlaceholder: "Buscar por titulo, resumo ou tecnologia...",
  searchAriaLabel: "Buscar projetos",
  allTagsLabel: "Todos",
  clearFiltersLabel: "Limpar filtros",
  emptyCatalogTitle: "Nenhum projeto encontrado",
  emptyCatalogDescription: "Nenhum projeto corresponde aos filtros selecionados no momento.",
  backToCatalogLabel: "Voltar para projetos",
  demoLabel: "Acessar Demo",
  repositoryLabel: "Ver Repositorio",
  featuredBadge: "Destaque",
  privateRepositoryTitle: "Codigo Privado / Institucional",
  privateRepositoryFallback: "Repositorio fechado sob politica de privacidade do cliente.",
  updatedPrefix: "Atualizado em",
  problemTitle: "Problema & Contexto",
  architectureTitle: "Decisoes Arquiteturais",
  tradeOffsTitle: "Trade-offs & Licoes Aprendidas",
  galleryTitle: "Galeria & Diagramas",
  gallerySubtitle: "Clique em qualquer imagem para ampliar no Lightbox.",
  galleryZoomLabel: "Ampliar imagem",
  coverFallback: "Capa do estudo de caso indisponivel",
  galleryFallback: "Imagem da galeria indisponivel",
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
