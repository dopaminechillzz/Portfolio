import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
// Replace local font with a google font for demo (e.g. Outfit or Syne) to act as display until Clash Display is available locally
import { Syne } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const clashDisplayFallback = Syne({
  variable: "--font-clash-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Engineer & Data Scientist Portfolio",
  description: "Award-Winning Cinematic Interactive Portfolio",
};

export const viewport = {
  themeColor: "#060606",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${clashDisplayFallback.variable} ${jetbrainsMono.variable} antialiased dark`}
    >
      <body>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}