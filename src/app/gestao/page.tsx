import type { Metadata } from "next";
import { GestaoOverviewPage } from "@/features/admin";

export const metadata: Metadata = {
  title: "Gestao",
  robots: { index: false, follow: false },
};

export default function GestaoPage() {
  return <GestaoOverviewPage />;
}
