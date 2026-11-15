import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/header/Navbar";
import ScrollRevealClient from "@/components/ScrollRevealClient";
import { siteDescription, siteName, siteUrl } from "@/lib/content";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});
const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
});

const title = "WonderWalls - Painting, Plastering & Stone Walls in Kyrenia";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title,
    description: siteDescription,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
  },
  keywords: [
    "WonderWalls",
    "construction services",
    "painting and decorating",
    "plastering",
    "stone walls",
    "black stone",
    "yellow stone",
    "general construction",
    "quality craftsmanship",
    "construction solutions",
    "Kyrenia",
    "Girne",
    "Cyprus",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${sans.variable} ${display.variable}`}
    >
      <body className="font-sans text-[15px] leading-relaxed antialiased">
        <a
          href="#main"
          className="sr-only rounded-[10px] bg-card px-4 py-2 font-medium text-foreground ring-2 ring-ring focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <ScrollRevealClient />
      </body>
    </html>
  );
}
