import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollTop } from "@/components/shared/ScrollTop";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const metadata: Metadata = {
  title: "SpainBuzzToday | Noticias y actualidad en español",
  description:
    "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "https://spainbuzztoday.com"),
  openGraph: {
    locale: "es_ES",
    title: "SpainBuzzToday | Noticias y actualidad en español",
    description: "Las noticias más relevantes, con contexto y rigor periodístico.",
    type: "website",
  },
  icons: {
    icon: "/favicon.png?v=2",
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <SiteChrome header={<Header />} footer={<Footer />} scrollTop={<ScrollTop />}>
            {children}
          </SiteChrome>
        </Suspense>
      </body>
    </html>
  );
}
