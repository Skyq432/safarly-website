import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { rest } from "@/lib/db";
import { fallbackTrips, fromRow, type Trip, type TripRow } from "@/data/trips";

export const TRIPS_TAG = "trips";

/** Published trips from Supabase. Cached for an hour; the admin area refreshes it the moment a trip is saved. */
export async function getTrips(): Promise<Trip[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TRIPS_TAG);
  try {
    const rows = await rest<TripRow[]>("trips?select=*&published=eq.true&order=sort.asc,month.asc", { key: "public" });
    return rows.map(fromRow);
  } catch (e) {
    // Database unreachable or not set up yet: keep the site working with the built-in list.
    console.warn("[trips] using the built-in list:", (e as Error).message);
    return fallbackTrips;
  }
}
