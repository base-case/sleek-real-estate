import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HomeKey Realty — Find Your Perfect Place to Call Home",
  description:
    "HomeKey Realty helps you find, buy, sell, and rent the perfect property. Browse apartments, houses, and commercial real estate with expert guidance at every step.",
  keywords: ["real estate", "homes for sale", "apartments", "property", "realty"],
  openGraph: {
    title: "HomeKey Realty — Find Your Perfect Place to Call Home",
    description:
      "Browse apartments, houses, and commercial real estate with expert guidance at every step.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
