import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GHARMAX — Care, connected",
  description: "GHARMAX creates thoughtful healthcare coordination tools, including Carthage Care, to bring people and care teams closer."
};

export const viewport: Viewport = { themeColor: "#f6f7f6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body>{children}<Analytics /></body></html>;
}
