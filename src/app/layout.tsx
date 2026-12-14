import type { Metadata, Viewport } from "next";
import { MagicCursor } from "@/components/animations/magic-cursor";
import { PortfolioBot } from "@/components/assistant/portfolio-bot";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muhammad Owais Khan | Full Stack Developer, Software Engineer & Data Analytics",
  description: "Portfolio of Muhammad Owais Khan — full stack software development, web and mobile applications, backend engineering, and data analytics.",
  applicationName: "M. Owais Khan Portfolio",
  openGraph: {
    title: "Muhammad Owais Khan | Full Stack Developer & Data Analytics",
    description: "Engineering software. Analyzing data. Building the future.",
    type: "website",
    locale: "en_US",
    siteName: "M. Owais Khan Portfolio",
    images: [{ url: "/images/owais-khan.png", width: 800, height: 1080, alt: "Muhammad Owais Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Owais Khan | Full Stack Developer",
    description: "Engineering software. Analyzing data. Building the future.",
    images: ["/images/owais-khan.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090b10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <MagicCursor />
        <PortfolioBot />
      </body>
    </html>
  );
}
