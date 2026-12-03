import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manu Dragomir",
  description: "Personal portfolio."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 sm:gap-16 sm:px-6 sm:py-12">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
