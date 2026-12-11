"use server";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { auth, rest, DbError } from "@/lib/db";
import { setSession, clearSession, isStaff, requireStaff, type Tokens } from "@/lib/session";
import { TRIPS_TAG } from "@/lib/trips";

export type FormState = { error?: string; saved?: boolean } | undefined;

/* ───────── sign in / out ───────── */
export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  const r = await auth<Tokens & { error_description?: string; msg?: string }>("token?grant_type=password", { method: "POST", body: { email, password } });
  if (!r.ok) return { error: r.status === 429 ? "Too many tries. Wait a few minutes and try again." : "That email and password don't match." };
  let staff = null;
  try { staff = await isStaff(email); } catch { return { error: "Signed in, but the staff list can't be read. Has the database setup been run?" }; }
  if (!staff) return { error: "This account doesn't have admin access. Ask the owner to add your email to the staff list." };
  await setSession(r.data);
  redirect("/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}

/* ───────── requests, bookings, messages ───────── */
const TABLES = {
  trip_requests: ["new", "contacted", "quoted", "booked", "closed"],
  bookings: ["provisional", "confirmed", "waitlist", "cancelled"],
  contact_messages: ["new", "replied", "closed"],
} as const;
type Table = keyof typeof TABLES;
const uuid = (v: unknown) => (typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v) ? v : null);

export async function updateItem(fd: FormData) {
  await requireStaff();
  const table = String(fd.get("table")) as Table, id = uuid(fd.get("id")), back = String(fd.get("back") ?? "/admin");
  if (!(table in TABLES) || !id) return;
  const patch: Record<string, unknown> = {};
  const status = fd.get("status");
  if (typeof status === "string" && (TABLES[table] as readonly string[]).includes(status)) patch.status = status;
  const notes = fd.get("staff_notes");
  if (typeof notes === "string") patch.staff_notes = notes.trim().slice(0, 4000) || null;
  if (Object.keys(patch).length) await rest(`${table}?id=eq.${id}`, { method: "PATCH", body: patch, prefer: "return=minimal" });
  redirect(back.startsWith("/admin") ? back : "/admin");
}

/* ───────── trips ───────── */
const TYPES = { umrah: "Group Umrah", girls: "Girls' Trip", guys: "Guys' Trip", family: "Family holiday" } as const;
const ORIGINS = { LON: "London", LAG: "Lagos", ABV: "Abuja", ANY: "London or Lagos" } as const;
const STATES = { open: "Booking open", few: "Few places left", sold: "Sold out", postponed: "Postponed" } as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const s = (fd: FormData, k: string, max = 300) => { const v = String(fd.get(k) ?? "").trim().slice(0, max); return v || null; };
const n = (fd: FormData, k: string) => { const v = String(fd.get(k) ?? "").replace(/[^\d.]/g, ""); return v ? Number(v) : null; };

function tripFromForm(fd: FormData): { row?: Record<string, unknown>; error?: string } {
  const name = s(fd, "name", 120), slugIn = s(fd, "slug", 80), type = s(fd, "type") as keyof typeof TYPES, origin = s(fd, "origin") as keyof typeof ORIGINS;
  const state = (s(fd, "state") ?? "open") as keyof typeof STATES, month = s(fd, "month", 7), onRequest = fd.get("on_request") === "on";
  if (!name) return { error: "Give the trip a name." };
  if (!(type in TYPES)) return { error: "Choose the trip type." };
  if (!(origin in ORIGINS)) return { error: "Choose where the trip departs from." };
  if (!(state in STATES)) return { error: "Choose the booking status." };
  if (!onRequest && !(month && /^\d{4}-\d{2}$/.test(month))) return { error: "Choose the month the trip departs." };
  const slug = (slugIn ?? name).toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!slug) return { error: "The web address needs letters or numbers." };
  const places = n(fd, "places_left"), capacity = n(fd, "capacity"), price = n(fd, "price");
  const whenLabel = onRequest ? "Any month" : `${MONTHS[Number(month!.slice(5)) - 1]} ${month!.slice(0, 4)}`;
  const stateLabel = state === "few" && places ? `${places} place${places === 1 ? "" : "s"} left` : onRequest ? "Tailor-made" : STATES[state];
  return {
    row: {
      slug, name, type, type_label: type === "umrah" && onRequest ? "Personalised Umrah" : TYPES[type],
      where_text: s(fd, "where_text", 120) ?? "", origin, origin_label: ORIGINS[origin],
      month: onRequest ? "any" : month, when_label: whenLabel, dates: s(fd, "dates", 300),
      currency: s(fd, "currency") === "NGN" ? "NGN" : "GBP", price: onRequest ? null : price, on_request: onRequest,
      state, state_label: stateLabel, places_left: places, capacity,
      // photos arrive in display order; the first is the main photo (cards, homepage), the rest make the gallery
      ...(() => {
        const photos = [...new Set(fd.getAll("photos").map(String).filter(photoOk))].slice(0, 30);
        return { image: photos[0] ?? "/media/trip-makkah.jpg", gallery: photos.slice(1) };
      })(),
      dest_code: s(fd, "dest_code", 3),
      published: fd.get("published") === "on", sort: n(fd, "sort") ?? 100,
    },
  };
}

const friendly = (e: unknown) =>
  e instanceof DbError && e.message.includes("duplicate") ? "Another trip already uses this web address. Change the web address."
  : e instanceof DbError && e.message.includes("gallery") ? "Photos can't be saved yet: the gallery column is missing in the database (run the photo setup line in Supabase)."
  : "Couldn't save. Please try again.";

/* ───────── trip photos (Supabase Storage, public bucket "trip-images") ───────── */
const BUCKET = "trip-images";
const TYPES_OK: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export type UploadResult = { url?: string; error?: string };

export async function uploadTripPhoto(fd: FormData): Promise<UploadResult> {
  await requireStaff();
  const file = fd.get("file");
  if (!(file instanceof File) || !file.size) return { error: "Choose a photo." };
  const ext = TYPES_OK[file.type];
  if (!ext) return { error: `${file.name}: use a JPG, PNG or WebP photo.` };
  if (file.size > 6 * 1024 * 1024) return { error: `${file.name} is too big (max 6 MB).` };
  const path = `trips/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY ?? "";
  const res = await fetch(`${base}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST", body: Buffer.from(await file.arrayBuffer()), cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": file.type, "Cache-Control": "max-age=31536000" },
  });
  if (!res.ok) { console.error("[upload]", res.status, (await res.text()).slice(0, 200)); return { error: `${file.name} couldn't be uploaded. Please try again.` }; }
  return { url: `${base}/storage/v1/object/public/${BUCKET}/${path}` };
}

/** Only our own photos may be saved on a trip: site photos or files in our storage bucket */
const photoOk = (u: string) => /^\/media\/[\w.-]+\.(jpe?g|png|webp)$/i.test(u) || u.startsWith(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`);

export async function saveTrip(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff();
  const id = uuid(fd.get("id"));
  const { row, error } = tripFromForm(fd);
  if (error || !row) return { error };
  try {
    if (id) await rest(`trips?id=eq.${id}`, { method: "PATCH", body: row, prefer: "return=minimal" });
    else await rest("trips", { method: "POST", body: row, prefer: "return=minimal" });
  } catch (e) { return { error: friendly(e) }; }
  updateTag(TRIPS_TAG); // the public site shows the change straight away
  if (!id) redirect("/admin/trips");
  return { saved: true };
}

export async function deleteTrip(fd: FormData) {
  await requireStaff();
  const id = uuid(fd.get("id"));
  if (id && fd.get("confirm") === "DELETE") {
    await rest(`trips?id=eq.${id}`, { method: "DELETE", prefer: "return=minimal" });
    updateTag(TRIPS_TAG);
  }
  redirect("/admin/trips");
}
