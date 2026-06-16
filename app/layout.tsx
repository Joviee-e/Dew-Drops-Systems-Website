import React from "react";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "../styles/globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cold Room Installation & Industrial Refrigeration Solutions | Dew Drops Systems",
    template: "%s | Dew Drops Systems"
  },
  description: "Expert cold room design, installation & support for agriculture, dairy, pharma & food processing. Custom-engineered refrigeration solutions for Indian businesses.",
  keywords: [
    "Cold room installation",
    "Industrial refrigeration systems",
    "Cold storage solutions",
    "Refrigeration engineering",
    "Temperature-controlled storage"
  ],
  authors: [{ name: "Dew Drops Systems Team" }],
  creator: "Dew Drops Systems",
  metadataBase: new URL("https://www.dewdropssystems.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.dewdropssystems.com",
    title: "Cold Room Installation & Industrial Refrigeration Solutions | Dew Drops Systems",
    description: "Expert cold room design, installation & support for agriculture, dairy, pharma & food processing. Custom-engineered refrigeration solutions for Indian businesses.",
    siteName: "Dew Drops Systems"
  },
  twitter: {
    card: "summary_large_image",
    title: "Cold Room Installation & Industrial Refrigeration Solutions | Dew Drops Systems",
    description: "Expert cold room design, installation & support for agriculture, dairy, pharma & food processing. Custom-engineered refrigeration solutions for Indian businesses.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-white text-dark-navy flex flex-col min-h-screen">
        <Navbar />
        {/* Main Content Area */}
        <main className="flex-grow pt-[73px] md:pt-[116px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
