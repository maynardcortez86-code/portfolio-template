import type { Metadata } from "next";
import { Space_Grotesk, Michroma } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/atoms/SmoothScroll";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});
const tech = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-tech",
});

export const metadata: Metadata = {
  title: "Maynard Cortez | Lead generation, video editing and n8n automation",
  description:
    "Lead generation, video editing and n8n automation. Maynard Cortez, based in Pasig City, Philippines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${grotesk.variable} ${tech.variable} font-grotesk`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
