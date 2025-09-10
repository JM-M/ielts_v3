import type { Metadata } from "next";
import {
  EB_Garamond,
  Geist_Mono,
  M_PLUS_Rounded_1c,
  Work_Sans,
} from "next/font/google";
import { Toaster } from "sonner";

import { NuqsAdapter } from "nuqs/adapters/next/app";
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
  weight: ["400", "500", "700", "800"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
          className={`${workSans.variable} ${geistMono.variable} ${mPlusRounded1c.variable} ${ebGaramond.variable} overflow-x-hidden font-sans antialiased`}
        >
          <Toaster />
          <NuqsAdapter>{children}</NuqsAdapter>
        </body>
      </html>
    </Providers>
  );
}
