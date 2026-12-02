import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi producto",
  description: "Prototipo del programa Desarrollo de producto con IA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-white text-neutral-900">{children}</body>
    </html>
  );
}
