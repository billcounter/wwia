import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WWIA: Human Knowledge vs Machine Learning",
  description: "RTS táctico contemporáneo: conocimiento humano contra predicción algorítmica.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
