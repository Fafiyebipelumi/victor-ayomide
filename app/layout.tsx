import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Victor Ayomide Awesu | Product Designer",
    template: "%s | Victor Ayomide Awesu",
  },
  description:
    "Product designer with 4 years of experience crafting calm, considered mobile and web products. Based in Lagos, Nigeria.",
  openGraph: {
    title: "Victor Ayomide Awesu | Product Designer",
    description: "Calm, considered mobile and web products. Selected work: Planner, Amora, Roamly.",
    images: ["/work/planner/01-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top" className={`${geist.variable} grain font-sans bg-paper text-ink antialiased`}>
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
