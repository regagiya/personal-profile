import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Sans_3, Tourney } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/navbar/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const source = Source_Sans_3({
  variable: "--source-sans-3",
  subsets: ["latin"],
});
const tourney = Tourney({
  variable: "--font-tourney",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Personal Page",
  icons: {
    icon: "/man.png",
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
        className={`${geistSans.variable} ${geistMono.variable} ${source.variable} ${tourney.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
