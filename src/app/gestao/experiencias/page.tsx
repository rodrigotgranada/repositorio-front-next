import type { Metadata } from "next";
import { GestaoExperiencesPage } from "@/features/admin";

export const metadata: Metadata = {
  title: "Gestao de Experiencias",
  robots: { index: false, follow: false },
};

export default function GestaoExperienciasPage() {
  return <GestaoExperiencesPage />;
}
