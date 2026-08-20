import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s | OrderBuk Restaurant POS Software',
    default: 'OrderBuk | India\'s Best Restaurant POS & Billing Software',
  },
  description: "OrderBuk is the best cloud-based Restaurant POS & Billing Software in India. Manage billing, inventory, KOT, and multi-branch restaurants with ease.",
  keywords: "Restaurant POS Software India, Best Restaurant POS Software, Restaurant Billing Software, Restaurant Management Software, Cloud POS Software India",
  openGraph: {
    title: 'OrderBuk | India\'s Best Restaurant POS & Billing Software',
    description: 'Cloud-based Restaurant POS Software for fast GST billing, inventory, table management, and real-time reports.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'OrderBuk'
  },
  robots: {
    index: true,
    follow: true,
  }
};

import DemoPopup from '@/components/DemoPopup';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${sora.variable}`}>
        {children}
        <DemoPopup />
      </body>
    </html>
  );
}
