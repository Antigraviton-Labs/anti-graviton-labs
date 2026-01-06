import type { Metadata } from "next";
import { Space_Grotesk, Inter, Prompt } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/providers";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Graviton Labs | Premium Animated Websites",
  description: "Designs That Pull Attention. Experiences That Convert. Premium animated websites for startups, creators, and modern businesses.",
  keywords: ["web design", "web development", "animated websites", "landing pages", "portfolio websites", "startup websites"],
  authors: [{ name: "Graviton Labs" }],
  openGraph: {
    title: "Graviton Labs | Premium Animated Websites",
    description: "Designs That Pull Attention. Experiences That Convert.",
    type: "website",
    locale: "en_US",
    siteName: "Graviton Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Graviton Labs | Premium Animated Websites",
    description: "Designs That Pull Attention. Experiences That Convert.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${prompt.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
