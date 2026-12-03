import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/atoms/SmoothScroll";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Maynard Cortez | Video editing, AI automation and lead generation",
  description:
    "Video editor, AI automation builder and lead-generation specialist based in Pasig City, Philippines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${grotesk.variable} ${serif.variable} font-grotesk`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
