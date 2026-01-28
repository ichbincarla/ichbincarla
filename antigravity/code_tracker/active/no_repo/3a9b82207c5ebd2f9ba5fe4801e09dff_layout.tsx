 import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import { DataProvider } from "@/components/providers/DataProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AYAM CRM - Sales Pipeline",
  description: "CRM system for AYAM Labs leadership and AI training workshops",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ca">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <DataProvider>
          <Sidebar>
            {children}
          </Sidebar>
        </DataProvider>
      </body>
    </html>
  );
}
 *cascade082Hfile:///c:/Users/carla/Desktop/personal/AYAM/CRM_AYAM/src/app/layout.tsx