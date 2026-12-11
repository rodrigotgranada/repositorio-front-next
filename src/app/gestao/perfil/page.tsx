import type { Metadata } from "next";
import { GestaoProfilePage } from "@/features/admin";

export const metadata: Metadata = {
  title: "Gestao de Perfil",
  robots: { index: false, follow: false },
};

export default function GestaoPerfilPage() {
  return <GestaoProfilePage />;
}
