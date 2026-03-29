import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://docintel.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DocIntel — AI-Powered Document Intelligence",
    template: "%s | DocIntel",
  },
  description:
    "Transform your documents into actionable intelligence. DocIntel uses AI to extract insights, answer questions, and automate document workflows — in seconds.",
  keywords: [
    "document intelligence",
    "AI document analysis",
    "document automation",
    "PDF analysis",
    "document Q&A",
    "enterprise document management",
  ],
  authors: [{ name: "DocIntel" }],
  creator: "DocIntel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "DocIntel",
    title: "DocIntel — AI-Powered Document Intelligence",
    description:
      "Transform your documents into actionable intelligence. DocIntel uses AI to extract insights, answer questions, and automate document workflows — in seconds.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DocIntel — AI-Powered Document Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DocIntel — AI-Powered Document Intelligence",
    description:
      "Transform your documents into actionable intelligence. Upload any document and ask anything.",
    images: ["/og-image.png"],
    creator: "@docintel",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
