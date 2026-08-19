import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Z&D Landscaping | Professional Lawn Care & Landscaping",
    template: "%s | Z&D Landscaping",
  },
  description:
    "Z&D Landscaping provides professional lawn care, mulching, landscaping, and fall cleanup services. Call (267) 894-6861 for a free quote.",
  keywords: [
    "landscaping",
    "lawn care",
    "lawn mowing",
    "mulching",
    "fall cleanup",
    "landscaping services",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Z&D Landscaping",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
