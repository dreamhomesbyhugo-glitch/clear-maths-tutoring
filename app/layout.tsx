import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CallBar } from "@/components/CallBar";
import "./globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://clear-maths-tutoring.vercel.app"),
  title: {
    default: "Clear Maths Tutoring | GCSE and A-level maths in Newcastle",
    template: "%s | Clear Maths Tutoring",
  },
  description:
    "GCSE and A-level maths tutoring in Newcastle upon Tyne, online or at home. Your first lesson is free. Call or book in one tap.",
  openGraph: {
    title: "Clear Maths Tutoring | GCSE and A-level maths in Newcastle",
    description: "GCSE and A-level maths tutoring in Newcastle upon Tyne. First lesson free.",
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F4E5F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main" className="with-call-bar flex-1">
          {children}
        </div>
        <SiteFooter />
        <CallBar />
        <Analytics />
      </body>
    </html>
  );
}
