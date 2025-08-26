import type { Metadata } from "next";
import { Geist_Mono, M_PLUS_Rounded_1c, Work_Sans } from "next/font/google";
import { Toaster } from "sonner";

import { Footer } from "@/components/layout/footer";
import { MainNavbar } from "@/components/layout/main-navbar";
import "./globals.css";
import Providers from "./providers";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mPlusRounded1c = M_PLUS_Rounded_1c({
  variable: "--font-m-plus-rounded-1c",
  subsets: ["latin"],
  weight: ["800"],
});

export const metadata: Metadata = {
  title: "Simple IELTS",
  description: "The easiest path to a higher IELTS score",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Providers>
      <html lang="en">
        <body
          className={`${workSans.variable} ${geistMono.variable} ${mPlusRounded1c.variable} bg-gradient-to-br from-blue-50 to-indigo-100 font-sans antialiased`}
        >
          <Toaster />
          <MainNavbar />
          {children}
          <Footer />
        </body>
      </html>
    </Providers>
  );
}
