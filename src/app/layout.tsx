import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DealScope - Amazon Product Research & Price Tracking",
  description: "Track prices, analyze competitors, and find the best deals on Amazon with DealScope's powerful research tools.",
  keywords: ["amazon", "price tracking", "deals", "product research", "price history", "comparison"],
  authors: [{ name: "DealScope" }],
  openGraph: {
    title: "DealScope - Find the Best Amazon Deals",
    description: "Track prices, analyze competitors, and never miss a deal on Amazon.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <Navbar />
        <main className="flex-1 relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
