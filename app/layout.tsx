import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Link from "next/link";
import { CartNav } from "./components/CartNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next15 Store",
  description: "Next15 Store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-4xl mx-auto p-4`}
      >
        <CartProvider>
          <header className="flex justify-between items-center py-4 border-b mb-8">
            <Link href="/" className="text-xl font-bold">Store</Link>
            <CartNav />
          </header>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}