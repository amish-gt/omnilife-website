import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://omnilife.dev";
const siteTitle = "OmniLife — Universal Software. Infinite Scale.";
const siteDescription =
  "OmniLife builds integrated software ecosystems — websites, mobile apps, custom software, AI solutions, UI/UX design, and cloud hosting — that simplify life and empower businesses to scale without limits.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | OmniLife",
  },
  description: siteDescription,
  keywords: [
    "OmniLife",
    "software development Kenya",
    "web development Nairobi",
    "mobile app development",
    "custom software solutions",
    "AI solutions Kenya",
    "UI UX design",
    "cloud hosting deployment",
    "Next.js development",
    "React developers Kenya",
  ],
  authors: [{ name: "OmniLife" }],
  creator: "OmniLife",
  publisher: "OmniLife",

  // Open Graph (Facebook, WhatsApp, LinkedIn link previews)
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "OmniLife",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OmniLife — Universal Software. Infinite Scale.",
      },
    ],
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}