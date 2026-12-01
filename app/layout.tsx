import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import QueryProvider from "@/providers/QueryProvider";
import Header from "@/components/Header/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TravelTrucks — Camper Rental",
    template: "%s | TravelTrucks",
  },
  description:
    "Find and rent your perfect camper with TravelTrucks. Explore available campers and plan your next adventure.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <QueryProvider>
  <Header />
  {children}
</QueryProvider>
      </body>
    </html>
  );
}