import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// TODO: update siteUrl once you've deployed (e.g. https://luke.vercel.app)
const siteUrl = "https://your-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Luke | Full-Stack Developer",
  description:
    "Luke (Lee Cheng Yan) - full-stack developer building modern web apps with React, Next.js and TypeScript.",
  keywords: [
    "Luke",
    "Lee Cheng Yan",
    "full-stack developer",
    "software engineer",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  authors: [{ name: "Luke" }],
  openGraph: {
    title: "Luke | Full-Stack Developer",
    description:
      "Full-stack developer building modern web apps with React, Next.js and TypeScript.",
    url: siteUrl,
    siteName: "Luke's Portfolio",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
