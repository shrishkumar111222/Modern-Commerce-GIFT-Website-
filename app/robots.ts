import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/cart", "/wishlist", "/compare", "/account"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
