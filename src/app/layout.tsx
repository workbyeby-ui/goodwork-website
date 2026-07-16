import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgressBar from "@/components/ProgressBar";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Good Work — Direct recruitment, Dubai to Poland",
  description:
    "We connect skilled workers in the Gulf with verified jobs in Poland, and guide you through every step. No middlemen. No false promises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden bg-cream text-ink">
        <ProgressBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
