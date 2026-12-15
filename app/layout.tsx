import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kinasih Media Store — Langganan Digital Terpercaya",
  description:
    "Beli langganan digital terpercaya: Netflix, Spotify, YouTube Premium, Canva, ChatGPT, Claude, dan 20+ layanan lainnya. Harga terjangkau, 800+ pelanggan puas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-[#0a0a0f] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
