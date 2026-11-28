import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Luke Lee · Software Engineering Portfolio", template: "%s · Luke Lee" },
  description: "Melbourne-based software engineering portfolio covering web and mobile development, software QA and technical integration.",
  authors: [{ name: "Cheng Yan Lee" }],
  openGraph: {
    title: "Luke Lee · Software Engineering Portfolio",
    description: "Selected software projects, case studies and contact details.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" id="top">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
