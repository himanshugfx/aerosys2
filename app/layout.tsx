import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aerosys Aviation - Advanced Autonomous Drone Technology",
  description: "Aerosys Aviation is a leading drone manufacturer specializing in autonomous drone solutions. Transforming industries through cutting-edge aerial intelligence and advanced UAV technology.",
  keywords: "autonomous drones, UAV, drone manufacturer, aerial intelligence, drone technology, Aerosys Aviation",
  authors: [{ name: "Aerosys Aviation" }],
  openGraph: {
    title: "Aerosys Aviation - Advanced Autonomous Drone Technology",
    description: "Leading drone manufacturer specializing in autonomous drone solutions and aerial intelligence for industrial applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
