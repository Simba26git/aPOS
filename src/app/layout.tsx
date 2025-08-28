import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import AuthLayout from "@/components/auth-layout";
import SystemSyncProvider from "@/components/system-sync-provider";
import InventoryMonitor from "@/components/inventory-monitor";
import SalesInventoryMonitor from "@/components/sales-inventory-monitor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Modern POS - Point of Sale System",
  description: "A modern, beautiful point of sale system built with Next.js, TypeScript, and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SystemSyncProvider>
            <AuthLayout>
              {children}
            </AuthLayout>
            <Toaster />
            <InventoryMonitor />
            <SalesInventoryMonitor />
          </SystemSyncProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
