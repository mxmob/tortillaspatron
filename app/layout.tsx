import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tortillas El Patrón | Tortillas y Totopos de Maíz Artesanales",
  description:
    "Fabricantes de tortillas y totopos de maíz 100% natural nixtamalizado. Sin conservadores ni añadidos. Desde Sabadell, vendemos a toda España.",
  keywords: [
    "tortillas de maíz",
    "totopos",
    "maíz nixtamalizado",
    "tortillas artesanales",
    "comida mexicana España",
    "tortillas El Patrón",
  ],
  openGraph: {
    title: "Tortillas El Patrón",
    description: "Tortillas y Totopos de Maíz 100% Natural",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
