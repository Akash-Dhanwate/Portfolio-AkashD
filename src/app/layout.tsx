/**
 * Defines the shared document shell, local font variables, and search/social
 * metadata used by every route in the portfolio.
 */
import type { Metadata, Viewport } from "next";
import { Fira_Sans_Condensed, Urbanist } from "next/font/google";
import "lenis/dist/lenis.css";
import "@fontsource/alfa-slab-one/latin-400.css";
import "@fontsource/bungee/latin-400.css";
import "@fontsource/doto/latin-900.css";
import "./globals.css";
import "@/motion/motion.css";
import { portfolio } from "@/data/portfolio";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

const headings = Fira_Sans_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "800",
  display: "swap",
});

const body = Urbanist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: portfolio.seoTitle, template: `%s — Akash Dhanwate` },
  description: portfolio.seoDescription,
  applicationName: "Akash Dhanwate Portfolio",
  authors: [{ name: portfolio.name, url: siteUrl }],
  creator: portfolio.name,
  publisher: portfolio.name,
  keywords: [
    "Akash Dhanwate",
    "Artificial Intelligence",
    "Data Science",
    "software development",
    "developer portfolio",
  ],
  alternates: { canonical: "/" },
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: "/icon.svg?v=3", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: "/icon.svg?v=3",
    apple: "/icon.svg?v=3",
    other: {
      rel: "icon",
      type: "image/svg+xml",
      url: "/icon.svg?v=3",
    },
  },
  openGraph: {
    type: "website",
    title: portfolio.seoTitle,
    description: portfolio.seoDescription,
    siteName: "Akash Dhanwate",
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Akash Dhanwate — AI and Data Science portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.seoTitle,
    description: portfolio.seoDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e0e1b",
  colorScheme: "light",
};

/** Wraps each route with the shared theme and metadata. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Akash Dhanwate",
    alternateName: ["Akash-Dhanwate", "4kashdhanwate", "codewithsky"],
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    jobTitle: "AI & Data Science Engineer and B.Tech Computer Engineering Student",
    description:
      "Akash Dhanwate is a B.Tech Computer Engineering student and AI & Data Science developer based in Maharashtra, India, building full-stack AI platforms, web automation tools, and modern web applications.",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Data Science",
      "Computer Engineering",
      "Next.js",
      "TypeScript",
      "Python",
      "Full-Stack Web Development",
    ],
    sameAs: [
      "https://github.com/akash-dhanwate",
      "https://linkedin.com/in/4kashdhanwate",
      "https://x.com/akash_dhanwate7",
      "https://www.instagram.com/akash_dhanwate1",
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${headings.variable} ${body.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
