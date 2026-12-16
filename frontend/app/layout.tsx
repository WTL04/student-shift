import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import HeaderWithSession from "./_components/HeaderWithSession";
import SiteHeader from "./_components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudentShift",
  description:
    "StudentShift: Making Life Easier, One Student at a Time. Connecting individuals and families with trusted college students for everyday help and personalized lessons.",
  icons: {
    icon: "/studentshift-logo.avif",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink antialiased">
        <Suspense
          fallback={<SiteHeader signedInRole={null} sessionLoaded={false} />}
        >
          <HeaderWithSession />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
