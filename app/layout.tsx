import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Press_Start_2P, VT323 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { work } from "@/lib/data";
import "./globals.css";
import "./retro/desktop.css";
import "./retro/workspace.css";
import "./retro/recruiter.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const pixel = Press_Start_2P({ variable: "--font-pixel", subsets: ["latin"], weight: "400" });
const vt = VT323({ variable: "--font-vt", subsets: ["latin"], weight: "400" });

const title = "Priyanshu Patel | Business Analyst & AI Product Builder";
const description = `${work.title} at ${work.company}. I work on Group Life products supporting a ₹1,500+ Cr premium portfolio and build AI tools and consumer apps.`;
const images = ["/retro/bengaluru.webp"];

export const metadata: Metadata = {
  metadataBase: new URL("https://priyanshu-patel-portfolio.vercel.app"),
  alternates: { canonical: "/" },
  title,
  description,
  icons: { icon: "/retro/workstation.webp" },
  openGraph: { title, description, type: "website", url: "/", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B0F14",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${pixel.variable} ${vt.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
