import "server-only";
import { rest } from "@/lib/db";

export type TripRequest = {
  id: string; ref: string; status: string; trip_type: string | null; destinations: string[]; when_text: string | null; flexibility: string | null;
  departing: string | null; hotel_level: string | null; adults: number; children: number; infants: number; budget: string | null; currency: string | null;
  notes: string | null; name: string; email: string; phone: string | null; contact_pref: string | null; staff_notes: string | null; created_at: string;
};
export type Booking = {
  id: string; ref: string; status: string; trip_slug: string; trip_name: string; waitlist: boolean; lead_name: string; email: string; phone: string;
  country: string | null; adults: number; children: number; infants: number; travellers: { first: string; last: string; kind: string; meal: string | null }[];
  notes: string | null; marketing_ok: boolean; staff_notes: string | null; created_at: string;
};
export type Message = { id: string; status: string; name: string; email: string; phone: string | null; topic: string | null; message: string; staff_notes: string | null; created_at: string };
export type AdminTrip = {
  id: string; slug: string; type: string; type_label: string; name: string; where_text: string; origin: string; origin_label: string; month: string;
  when_label: string; dates: string | null; currency: string; price: string | number | null; on_request: boolean; state: string; state_label: string;
  places_left: number | null; capacity: number | null; image: string; gallery?: string[] | null; dest_code: string | null; published: boolean; sort: number; updated_at: string;
};

export const STATUS = {
  trip_requests: ["new", "contacted", "quoted", "booked", "closed"],
  bookings: ["provisional", "confirmed", "waitlist", "cancelled"],
  contact_messages: ["new", "replied", "closed"],
} as const;

const id = (v: string) => (/^[0-9a-f-]{36}$/i.test(v) ? v : "00000000-0000-0000-0000-000000000000");

/** Wraps a read so a page can show a friendly message instead of crashing */
export async function safe<T>(fn: () => Promise<T>): Promise<{ data?: T; error?: string }> {
  try { return { data: await fn() }; } catch (e) { return { error: (e as Error).message }; }
}

export const listRequests = (status?: string) =>
  rest<TripRequest[]>(`trip_requests?select=*&order=created_at.desc&limit=200${status ? `&status=eq.${encodeURIComponent(status)}` : ""}`);
export const getRequest = async (v: string) => (await rest<TripRequest[]>(`trip_requests?select=*&id=eq.${id(v)}`))[0];
export const listBookings = (status?: string) =>
  rest<Booking[]>(`bookings?select=*&order=created_at.desc&limit=200${status ? `&status=eq.${encodeURIComponent(status)}` : ""}`);
export const getBooking = async (v: string) => (await rest<Booking[]>(`bookings?select=*&id=eq.${id(v)}`))[0];
export const listMessages = (status?: string) =>
  rest<Message[]>(`contact_messages?select=*&order=created_at.desc&limit=200${status ? `&status=eq.${encodeURIComponent(status)}` : ""}`);
export const listTrips = () => rest<AdminTrip[]>("trips?select=*&order=sort.asc,month.asc");
export const getTrip = async (v: string) => (await rest<AdminTrip[]>(`trips?select=*&id=eq.${id(v)}`))[0];

/** Count of rows, using PostgREST's exact count header */
export async function count(table: string, filter = ""): Promise<number> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${table}?select=id${filter}`, {
    method: "HEAD", cache: "no-store",
    headers: { apikey: process.env.SUPABASE_SECRET_KEY ?? "", Prefer: "count=exact" },
  });
  if (!res.ok) throw new Error(`count ${table}: ${res.status}`);
  return Number(res.headers.get("content-range")?.split("/")[1] ?? 0);
}
