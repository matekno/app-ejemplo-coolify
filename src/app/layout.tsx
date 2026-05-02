import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coolify Deploy Check",
  description: "Minimal app to validate Coolify deployment",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen p-6 md:p-10">{children}</body>
    </html>
  );
}