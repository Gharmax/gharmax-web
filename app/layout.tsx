import type { Metadata, Viewport } from "next";
import { Almarai } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["400", "700", "800"],
  variable: "--font-almarai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GHARMAX — Care, connected",
  description:
    "GHARMAX creates thoughtful healthcare coordination tools, including Carthage Care, to bring people and care teams closer.",
};

export const viewport: Viewport = {
  themeColor: "#f6f7f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={almarai.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}