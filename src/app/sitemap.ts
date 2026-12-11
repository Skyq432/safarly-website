import type { MetadataRoute } from "next";
import { getTrips } from "@/lib/trips";

const BASE = "https://www.safarlytravels.com"; // proposed domain, still to be approved

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const trips = await getTrips();
  const pages = ["", "/umrah", "/holidays", "/trips", "/request-a-trip", "/visa-assistance", "/about", "/faq", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: BASE + p, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...trips.filter((t) => !t.onRequest).map((t) => ({ url: `${BASE}/trips/${t.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
  ];
}
