import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Git Flow Playground",
  description: "Atividade interativa para aprender Git Flow"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}