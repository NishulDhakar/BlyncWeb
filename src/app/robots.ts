import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // One policy for every crawler, search engines and AI assistants alike
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/play/", "/api/", "/admin/", "/profile/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
