import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Next.js Sederhana",
  description: "Website sederhana dengan next.js +  Tailwind",
};

export default function RootLayout({children} : {children: React.ReactNode}) {
  return (
    <html lang="id">
    <body className="min-h-dvh bg-gradient-to-br from-white to-slate-50 text-slate-800 antialiased">
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
    </body>
    </html>
  );
}