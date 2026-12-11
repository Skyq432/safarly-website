import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/my-booking", "/trips/*/book", "/admin", "/api"] },
    sitemap: "https://www.safarlytravels.com/sitemap.xml",
  };
}
