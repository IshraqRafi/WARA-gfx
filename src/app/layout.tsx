import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import SmoothScrolling from "@/components/SmoothScrolling";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const title = "WARA gfx — Video & Content, Websites & Apps";
const description =
  "WARA gfx edits short-form clips, testimonials and YouTube packaging, and redesigns websites and fixes mobile UX and speed for US businesses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wara-gfx.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "WARA gfx",
    title,
    description,
    url: "https://wara-gfx.vercel.app",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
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
        className={`${inter.variable} antialiased bg-black text-white`}
      >
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
