import { rest, makeRef } from "@/lib/db";
import { getTrips } from "@/lib/trips";
import { tripBySlug } from "@/data/trips";
import { body, bad, failed, txt, int, emailOk, phoneOk } from "@/lib/forms";

/* Provisional booking / waiting list → bookings. No payment and no passport details. */
export async function POST(req: Request) {
  const b = await body(req);
  if (!b) return bad("Something went wrong with the form. Please try again.");

  const trip = tripBySlug(await getTrips(), String(b.tripSlug ?? ""));
  if (!trip || trip.onRequest) return bad("This trip is no longer available. Please choose another trip.", 404);
  if (trip.state === "postponed") return bad("This trip has been postponed, so it can't be booked right now.", 409);

  const name = txt(b.name, 120), email = txt(b.email, 200), phone = txt(b.phone, 40);
  if (!name || name.length < 2) return bad("Enter your full name");
  if (!email || !emailOk(email)) return bad("Enter an email like name@example.com");
  if (!phone || !phoneOk(phone)) return bad("Enter a phone number with the country code");
  if (b.consent !== true) return bad("Please agree to the booking terms to send your request");

  const adults = int(b.adults, 1, 20, 1), children = int(b.children, 0, 20, 0), infants = int(b.infants, 0, 20, 0);
  const list = Array.isArray(b.travellers) ? b.travellers.slice(0, 20) : [];
  const travellers = list.map((t) => {
    const r = (t ?? {}) as Record<string, unknown>;
    return { first: txt(r.first, 60), last: txt(r.last, 60), kind: txt(r.kind, 10), meal: txt(r.meal, 40) };
  });
  if (travellers.length !== adults + children + infants || travellers.some((t) => !t.first || !t.last))
    return bad("Enter a first and last name for every traveller");

  const waitlist = trip.state === "sold" || b.waitlist === true;
  const ref = makeRef("SF");
  try {
    await rest("bookings", {
      method: "POST", prefer: "return=minimal",
      body: {
        ref, status: waitlist ? "waitlist" : "provisional", waitlist, trip_slug: trip.slug, trip_name: trip.name,
        lead_name: name, email: email.toLowerCase(), phone, country: txt(b.country, 60),
        adults, children, infants, travellers, notes: txt(b.notes, 2000), marketing_ok: b.marketing === true,
      },
    });
    return Response.json({ ok: true, ref, waitlist });
  } catch (e) { return failed(e); }
}
