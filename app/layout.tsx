import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "MarketingCopilot | Agência IA para negócios locais",
  description:
    "Eu organizo seu Instagram, WhatsApp e Google para mais pessoas entrarem em contato com seu negócio."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="bg-background font-sans antialiased">{children}</body>
    </html>
  );
}
