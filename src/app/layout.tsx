import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SavedProvider } from "@/lib/saved";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "مِنحة | المنح الدراسية لطلاب غزة", template: "%s | مِنحة" },
  description: "اكتشف المنح الدراسية المتاحة لطلاب غزة، مع الشروط والأوراق المطلوبة وخطوات التقديم.",
  robots: { index: false, follow: false }, // احذفيه لما نحط بيانات حقيقية
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body className="flex min-h-screen flex-col">
        <SavedProvider>
          <Suspense fallback={<div className="h-[65px] border-b border-line bg-white" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
          <Footer />
          <ChatWidget />
        </SavedProvider>
      </body>
    </html>
  );
}