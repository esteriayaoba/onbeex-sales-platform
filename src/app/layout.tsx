import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "OnBeeX Sales Platform",
  description: "Enterprise Sales Management Platform",
};

import { RoleProvider } from "@/context/RoleContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dmSans.variable} suppressHydrationWarning>
        <RoleProvider>
          {children}
        </RoleProvider>
      </body>
    </html>
  );
}
