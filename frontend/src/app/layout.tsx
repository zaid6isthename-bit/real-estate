import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Navi Mumbai House Price Predictor | AI Valuation",
  description: "Get accurate, AI-powered real estate price predictions for Navi Mumbai property market.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.className} min-h-screen bg-slate-950 text-white transition-colors duration-300`}>
        {children}
      </body>
    </html>
  );
}
