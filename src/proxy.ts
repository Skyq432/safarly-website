import { NextResponse, type NextRequest } from "next/server";

/* Keeps staff signed in: when the short-lived access cookie has expired but the refresh cookie is still there,
   swap it for fresh tokens before the admin page runs. */
const ACCESS = "sf_at", REFRESH = "sf_rt";

export async function proxy(request: NextRequest) {
  const refresh = request.cookies.get(REFRESH)?.value;
  if (request.cookies.get(ACCESS) || !refresh) return NextResponse.next();

  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "", "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refresh }),
  }).catch(() => null);
  if (!res?.ok) {
    const out = NextResponse.next();
    out.cookies.delete(REFRESH);
    return out;
  }
  const t = (await res.json()) as { access_token: string; refresh_token: string; expires_in: number };
  const opts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/" };
  request.cookies.set(ACCESS, t.access_token); // so this request's page sees the new token
  const out = NextResponse.next({ request });
  out.cookies.set(ACCESS, t.access_token, { ...opts, maxAge: Math.max(60, t.expires_in - 60) });
  out.cookies.set(REFRESH, t.refresh_token, { ...opts, maxAge: 60 * 60 * 24 * 14 });
  return out;
}

export const config = { matcher: "/admin/:path*" };
