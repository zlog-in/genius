import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "🇺🇸 GENIUS Act Study Guide | 美国稳定币法案学习指南",
  description: "Interactive learning platform for the GENIUS Act (Guiding and Establishing National Innovation for U.S. Stablecoins Act). Study U.S. stablecoin regulations in English and Chinese. 美国稳定币国家创新指导和建立法案互动学习平台。",
  keywords: ["GENIUS Act", "stablecoin", "cryptocurrency", "regulation", "USA", "稳定币", "加密货币", "监管"],
  authors: [{ name: "GENIUS Act Study Guide" }],
  openGraph: {
    title: "🇺🇸 GENIUS Act Study Guide",
    description: "Interactive learning platform for U.S. stablecoin regulations",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
