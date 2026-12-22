import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/components.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Independent Film Production Studio`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Independent Film Production Studio`,
    description: siteConfig.description,
    images: ["/assets/optimized/hero-studio-set.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Independent Film Production Studio`,
    description: siteConfig.description,
    images: ["/assets/optimized/hero-studio-set.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader variant="a" />
        <main id="main-content">{children}</main>
        <SiteFooter variant="a" />
      </body>
    </html>
  );
}
