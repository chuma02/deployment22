import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Enterprise Deployment Platform",
  description: "Production-grade deployment baseline for Enterprise SaaS."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
