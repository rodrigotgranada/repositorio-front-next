import type { Metadata } from "next";
import { GestaoMessagesPage } from "@/features/admin";

export const metadata: Metadata = {
  title: "Mensagens Recebidas",
  robots: { index: false, follow: false },
};

export default function GestaoMensagensPage() {
  return <GestaoMessagesPage />;
}
