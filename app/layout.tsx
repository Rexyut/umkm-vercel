import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dapur Pamulang — Katalog Produk",
  description: "Katalog produk UMKM. Tugas Cloud Computing, di-deploy di Vercel.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
