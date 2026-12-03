/** Creates crawler instructions and points search engines to the sitemap. */
import type { MetadataRoute } from "next";

/** Allows standard search crawlers to index the public portfolio pages. */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codewithsky.site").replace(/\/$/, "");

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
