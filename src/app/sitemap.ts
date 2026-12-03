/** Publishes the canonical public URL of the portfolio to search crawlers. */
import type { MetadataRoute } from "next";

/** Returns the homepage entry for Next.js to serve as sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
