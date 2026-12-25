import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Digital Steps — GHARMAX",
  description:
    "Digital Steps by Gharmax — futuristic digital media systems, social channel architecture, and campaign execution. Reliable Solutions, Built to Serve.",
  alternates: {
    canonical: "https://www.gharmax.com/digital-steps",
  },
  openGraph: {
    title: "Digital Steps — GHARMAX",
    description:
      "Digital Steps by Gharmax — futuristic digital media systems, social channel architecture, and campaign execution. Reliable Solutions, Built to Serve.",
    url: "https://www.gharmax.com/digital-steps",
    siteName: "GHARMAX",
    type: "website",
    images: [
      {
        url: "/images/digital-steps-logo.png",
        alt: "Digital Steps — GHARMAX",
      },
    ],
  },
};

export default function DigitalStepsLayout({ children }: { children: ReactNode }) {
  return children;
}