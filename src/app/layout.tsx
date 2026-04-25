import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "WellShift | AI-Powered Recovery for Desk Workers",
  description: "Micro-recovery sessions for neck pain, eye strain, burnout, and back pain — triggered by your actual work pattern.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#0A0A0A] text-white antialiased">{children}</body>
    </html>
  );
}
