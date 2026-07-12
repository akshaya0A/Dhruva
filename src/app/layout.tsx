import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dhruva — Authentic Indian Clothing & Fabrics, Seattle",
    template: "%s | Dhruva",
  },
  description:
    "Dhruva imports authentic Indian sarees, kurtas, lehengas, dupattas, and handloom fabrics directly from artisans and stores across India — with full transparency about where every piece comes from and what its makers were paid.",
  keywords: [
    "Indian clothing Seattle",
    "sarees",
    "handloom fabrics",
    "Banarasi silk",
    "Kanjivaram",
    "fair trade Indian textiles",
  ],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Dhruva — The star that guides you home",
    description:
      "Authentic Indian craftsmanship, brought to Seattle with full transparency.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#6d1a2d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <Header />
          <main className="min-h-[70vh] flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
