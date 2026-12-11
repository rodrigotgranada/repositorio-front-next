import type { Metadata } from "next";
import { GestaoProjectsPage } from "@/features/admin";

export const metadata: Metadata = {
  title: "Gestao de Projetos",
  robots: { index: false, follow: false },
};

export default function GestaoProjetosPage() {
  return <GestaoProjectsPage />;
}
