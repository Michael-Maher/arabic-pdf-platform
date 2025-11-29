import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PDF عربي - منصة معالجة ملفات PDF باللغة العربية",
  description: "منصة متخصصة في معالجة ملفات PDF باللغة العربية مع أدوات متقدمة للتحويل والتعرف على النصوص وإصلاح النصوص المكسورة",
  keywords: "PDF عربي, تحويل PDF, OCR عربي, إصلاح النص العربي, ضغط PDF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
