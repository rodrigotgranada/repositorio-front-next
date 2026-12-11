import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeInitializer } from "@/shared/ui/molecules/ThemeInitializer";
import { resolveSiteUrl } from "@/shared/utils/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rodrigo Granada | Engenheiro de Software Java & Next.js",
    template: "%s | Rodrigo Granada",
  },
  description:
    "Portfolio profissional e hub de estudos de caso arquiteturais construidos com Java 21, Quarkus 3 e Next.js.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Rodrigo Granada",
    title: "Rodrigo Granada | Engenheiro de Software Java & Next.js",
    description:
      "Portfolio profissional e hub de estudos de caso arquiteturais construidos com Java 21, Quarkus 3 e Next.js.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodrigo Granada | Engenheiro de Software Java & Next.js",
    description:
      "Portfolio profissional e hub de estudos de caso construidos com Java 21, Quarkus 3 e Next.js.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeInitializer />
        {children}
      </body>
    </html>
  );
}
