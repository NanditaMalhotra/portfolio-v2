import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HashScroll from "@/components/HashScroll";
// Both fonts self-hosted via Fontsource — next/font/google's Turbopack font
// pipeline (@vercel/turbopack-next/internal/font/google/font) fails to resolve
// on Vercel's build, and the Google Fonts URL for MuseoModerno returns 400 anyway.
import "@fontsource/hanken-grotesk/300.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/500.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/hanken-grotesk/700.css";
import "@fontsource/hanken-grotesk/800.css";
import "@fontsource/museomoderno/400.css";
import "@fontsource/museomoderno/500.css";
import "@fontsource/museomoderno/600.css";
import "@fontsource/museomoderno/700.css";
import "@fontsource/museomoderno/800.css";
import "@fontsource/museomoderno/900.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nandita Malhotra",
  description:
    "Product designer creating inclusive digital experiences at the intersection of research, systems thinking, and visual craft.",
  openGraph: {
    title: "Nandita Malhotra",
    description:
      "Product designer creating inclusive digital experiences at the intersection of research, systems thinking, and visual craft.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-cream text-ink font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <HashScroll />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
