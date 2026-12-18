import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Almarai } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-almarai",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gharmax.com"),
  title: "GHARMAX",
  description: "Reliable Solutions, Built to Serve.",
  openGraph: {
    title: "GHARMAX",
    description: "Reliable Solutions, Built to Serve.",
    url: "https://www.gharmax.com",
    siteName: "GHARMAX",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "GHARMAX — Reliable Solutions, Built to Serve.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GHARMAX",
    description: "Reliable Solutions, Built to Serve.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={almarai.variable}>
      <body>{children}</body>
    </html>
  );
}