import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GHARMAX — Built around care",
  description: "GHARMAX builds reliable custom applications and scalable software solutions for businesses and consumers."
};

export const viewport: Viewport = { themeColor: "#f6f7f6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body>{children}<Analytics /></body></html>;
}
