import "server-only";

/* Talks to the Safarly Supabase backend over its REST API (no extra packages).
   "public" uses the publishable key and obeys Row Level Security (only published trips are readable).
   "secret" bypasses it: only for server code (form handlers, the admin area). Never import this file in browser code. */
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const SECRET_KEY = process.env.SUPABASE_SECRET_KEY ?? "";

export const dbConfigured = Boolean(URL && PUBLIC_KEY && SECRET_KEY);

export class DbError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

type Opts = { key?: "public" | "secret"; method?: string; body?: unknown; prefer?: string };

/** PostgREST call, e.g. rest("trips?select=*&published=eq.true") */
export async function rest<T = unknown>(path: string, { key = "secret", method = "GET", body, prefer }: Opts = {}): Promise<T> {
  if (!dbConfigured) throw new DbError(0, "Supabase is not configured (.env.local)");
  const k = key === "secret" ? SECRET_KEY : PUBLIC_KEY;
  const res = await fetch(`${URL}/rest/v1/${path}`, {
    method,
    headers: { apikey: k, "Content-Type": "application/json", ...(prefer ? { Prefer: prefer } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new DbError(res.status, `${method} ${path.split("?")[0]}: ${res.status} ${(await res.text()).slice(0, 300)}`);
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

/** Supabase Auth call (login, refresh, current user) */
export async function auth<T = unknown>(path: string, { method = "GET", body, token }: { method?: string; body?: unknown; token?: string } = {}): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch(`${URL}/auth/v1/${path}`, {
    method,
    headers: { apikey: PUBLIC_KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  let data: T; try { data = await res.json(); } catch { data = {} as T; }
  return { ok: res.ok, status: res.status, data };
}

/** Short readable reference such as SF-7K2QX (no 0/O/1/I to avoid mix-ups) */
export function makeRef(prefix: string) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return `${prefix}-${[...bytes].map((b) => abc[b % abc.length]).join("")}`;
}
