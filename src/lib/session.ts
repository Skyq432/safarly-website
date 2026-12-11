import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth, rest } from "@/lib/db";

/* Admin sign-in: Supabase Auth issues the tokens; we keep them in httpOnly cookies the browser's scripts can't read.
   Being signed in is not enough: the email must also be in the `staff` table. */
export const ACCESS = "sf_at";
export const REFRESH = "sf_rt";
export const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/" };

export type Tokens = { access_token: string; refresh_token: string; expires_in: number };
export type Staff = { email: string; name: string | null };

export async function setSession(t: Tokens) {
  const c = await cookies();
  c.set(ACCESS, t.access_token, { ...cookieOpts, maxAge: Math.max(60, t.expires_in - 60) });
  c.set(REFRESH, t.refresh_token, { ...cookieOpts, maxAge: 60 * 60 * 24 * 14 });
}

export async function clearSession() {
  const c = await cookies();
  c.delete(ACCESS);
  c.delete(REFRESH);
}

export async function isStaff(email: string): Promise<Staff | null> {
  const rows = await rest<Staff[]>(`staff?select=email,name&email=eq.${encodeURIComponent(email.toLowerCase())}`);
  return rows[0] ?? null;
}

/** The signed-in staff member, or null */
export async function getStaff(): Promise<Staff | null> {
  const token = (await cookies()).get(ACCESS)?.value;
  if (!token) return null;
  const r = await auth<{ email?: string }>("user", { token });
  if (!r.ok || !r.data.email) return null;
  return isStaff(r.data.email);
}

/** Use at the top of every admin page and action */
export async function requireStaff(): Promise<Staff> {
  const s = await getStaff();
  if (!s) redirect("/admin/login");
  return s;
}
