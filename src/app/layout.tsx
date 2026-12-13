import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { UpdateNotice } from "@/components/UpdateNotice";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jibber Jabble — 3rd Player Companion",
  description:
    "Play Jibber Jabble with 2 humans! Your tactile 3rd-player AI companion joins the clockwise circle, builds letter-by-letter clues with Jibber & Jabble, and guesses your 3-clue words.",
  manifest: undefined,
};

export const viewport: Viewport = {
  themeColor: "#FF5A36",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fredoka.variable}`}>
      <body className="bg-tabletop min-h-dvh antialiased selection:bg-[#FF5A36]/20 selection:text-[#1C1528]">
        {children}
        <UpdateNotice />
      </body>
    </html>
  );
}
