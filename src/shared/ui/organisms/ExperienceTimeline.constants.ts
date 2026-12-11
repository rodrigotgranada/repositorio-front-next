import type { ExperienceType } from "@/shared/types";
import type { BadgeTone } from "@/shared/ui/atoms/Badge";

export const EXPERIENCE_TIMELINE_CONSTANTS = {
  eyebrow: "Trajetoria",
  title: "Experiencias & Formacao",
  subtitle: "Evolucao tecnica, entregas em producao e formacao academica.",
  currentLabel: "Atual",
  emptyTitle: "Trajetoria em atualizacao",
  emptyDescription: "Experiencias profissionais e academicas serao listadas em breve.",
  typeLabels: {
    WORK: "Experiencia",
    EDUCATION: "Formacao",
    CERTIFICATION: "Certificacao",
  } satisfies Record<ExperienceType, string>,
  typeTones: {
    WORK: "primary",
    EDUCATION: "success",
    CERTIFICATION: "warning",
  } satisfies Record<ExperienceType, BadgeTone>,
} as const;
