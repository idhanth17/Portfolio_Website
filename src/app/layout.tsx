import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for clean, modern look
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Who's Watching?",
  description: "A personalized, interactive portfolio experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antsialiased min-h-screen bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
