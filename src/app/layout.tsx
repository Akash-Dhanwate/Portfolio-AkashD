// /**
//  * Defines the shared document shell, local font variables, and search/social
//  * metadata used by every route in the portfolio.
//  */
// import type { Metadata, Viewport } from "next";
// import { Syne, Outfit } from "next/font/google";
// // Next.js processes this global stylesheet; TypeScript may not resolve CSS imports.
// // @ts-expect-error CSS side-effect imports are handled by the Next.js bundler.
// import "./globals.css";
// import SmoothScroll from "@/components/SmoothScroll";
// import { portfolio } from "@/data/portfolio";
// import PortfolioLoader from "@/components/loader";

// const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

// const syne = Syne({
//   subsets: ["latin"],
//   variable: "--font-syne",
//   weight: ["400", "600", "700", "800"],
//   display: "swap",
// });

// const outfit = Outfit({
//   subsets: ["latin"],
//   variable: "--font-outfit",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   metadataBase: new URL(siteUrl),
//   title: { default: portfolio.seoTitle, template: `%s — Akash Dhanwate` },
//   description: portfolio.seoDescription,
//   applicationName: "Akash Dhanwate Portfolio",
//   authors: [{ name: portfolio.name, url: siteUrl }],
//   creator: portfolio.name,
//   publisher: portfolio.name,
//   keywords: [
//     "Akash Dhanwate",
//     "Artificial Intelligence",
//     "Data Science",
//     "software development",
//     "developer portfolio",
//   ],
//   alternates: { canonical: "/" },
//   category: "technology",
//   formatDetection: { email: false, address: false, telephone: false },
//   openGraph: {
//     type: "website",
//     title: portfolio.seoTitle,
//     description: portfolio.seoDescription,
//     siteName: "Akash Dhanwate",
//     url: "/",
//     images: [
//       {
//         url: "/opengraph-image",
//         width: 1200,
//         height: 630,
//         alt: "Akash Dhanwate — AI and Data Science portfolio",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: portfolio.seoTitle,
//     description: portfolio.seoDescription,
//     images: ["/opengraph-image"],
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },
// };

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   themeColor: "#121212",
//   colorScheme: "dark",
// };

// /** Wraps each route with the shared theme, loading screen, and smooth scrolling. */
// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className="dark">
//       <body
//         className={`${syne.variable} ${outfit.variable} font-sans antialiased bg-[#121212] text-white selection:bg-white selection:text-black`}
//       >
//         <PortfolioLoader />
//         <SmoothScroll>
//           {children}
//         </SmoothScroll>
//       </body>
//     </html>
//   );
// }



































/**
 * Defines the shared document shell, local font variables, and search/social
 * metadata used by every route in the portfolio.
 */
import type { Metadata, Viewport } from "next";
import { Syne, Outfit } from "next/font/google";
// Next.js processes this global stylesheet; TypeScript may not resolve CSS imports.
// @ts-expect-error CSS side-effect imports are handled by the Next.js bundler.
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { portfolio } from "@/data/portfolio";
import PortfolioLoader from "@/components/loader";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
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
  themeColor: "#121212",
  colorScheme: "dark",
};

/** Wraps each route with the shared theme, loading screen, and smooth scrolling. */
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
      "https://github.com",
      "https://linkedin.com",
      "https://instagram.com",
      "https://wikidata.org"
    ],
  };

  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${outfit.variable} font-sans antialiased bg-[#121212] text-white selection:bg-white selection:text-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <PortfolioLoader />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}