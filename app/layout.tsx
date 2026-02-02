import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CleanCheck - On nettoie seulement ce qui est nécessaire",
  description: "Service professionnel de diagnostic et nettoyage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
