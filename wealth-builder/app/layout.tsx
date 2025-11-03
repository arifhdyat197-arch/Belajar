import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jalan Menuju Kaya di Usia Muda",
  description: "Panduan lengkap strategi, mindset, dan action plan untuk mencapai kebebasan finansial di usia muda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
