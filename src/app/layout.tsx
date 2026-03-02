import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLaout from "@/components/client-layout";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FINLYTICS | Financial Dashboard",
  description: "Advanced wealth management and analytics.",
  icons: {
    icon: "/icon.svg", // Standard
    shortcut: "/icon.svg",
    apple: "/icon.svg", // For users who save your site to their iPhone home screen
  },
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
        <ClientLaout>{children}</ClientLaout>
      </body>
    </html>
  );
}
