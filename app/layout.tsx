import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://boitumelokotane.vercel.app"
  ),
  title: "Boitumelo Kotane | Software Engineer",
  description:
    "Portfolio of Boitumelo Kotane — Full-Stack Developer & Backend Specialist based in Gauteng, South Africa. Node.js, TypeScript, React Native, and cloud technologies.",
  openGraph: {
    title: "Boitumelo Kotane | Software Engineer",
    description:
      "Full-Stack & Mobile Developer portfolio showcasing React, React Native, and cloud projects.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://boitumelokotane.vercel.app",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
