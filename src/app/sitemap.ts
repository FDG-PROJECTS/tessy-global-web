import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tessy-global.vercel.app";
  // Page unique : une seule URL. Les ancres (#services…) ne sont pas des pages pour Google.
  return [{ url: baseUrl, changeFrequency: "weekly", priority: 1 }];
}
