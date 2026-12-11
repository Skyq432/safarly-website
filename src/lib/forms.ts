import "server-only";

/* Shared checks for the public forms. The browser checks too, but only these count. */
export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 200;
export const phoneOk = (v: string) => /^\+?[\d\s()-]{9,}$/.test(v) && v.replace(/\D/g, "").length >= 9 && v.length <= 40;

/** Trimmed text, cut to a safe length; empty → null */
export const txt = (v: unknown, max = 500): string | null => {
  if (typeof v !== "string") return null;
  const s = v.trim().slice(0, max);
  return s || null;
};
export const int = (v: unknown, min: number, max: number, dflt: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
};

export const bad = (message: string, status = 400) => Response.json({ ok: false, message }, { status });
export const failed = (e: unknown) => {
  console.error("[forms]", (e as Error).message);
  return Response.json({ ok: false, message: "We couldn't send this right now. Please try again, or message us on WhatsApp." }, { status: 503 });
};

/** Read a JSON body of at most ~50 KB; null if it isn't JSON */
export async function body(req: Request): Promise<Record<string, unknown> | null> {
  const raw = await req.text();
  if (raw.length > 50_000) return null;
  try { const v = JSON.parse(raw); return v && typeof v === "object" && !Array.isArray(v) ? v : null; } catch { return null; }
}
