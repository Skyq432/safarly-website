import { rest, makeRef } from "@/lib/db";
import { body, bad, failed, txt, int, emailOk, phoneOk } from "@/lib/forms";

/* Request a Trip form → trip_requests */
export async function POST(req: Request) {
  const b = await body(req);
  if (!b) return bad("Something went wrong with the form. Please try again.");
  if (txt(b.website)) return Response.json({ ok: true, ref: "RQ-THANKS" }); // spam trap: pretend it worked

  const name = txt(b.name, 120), email = txt(b.email, 200), phone = txt(b.phone, 40), when = txt(b.when, 120);
  if (!name || name.length < 2) return bad("Enter your name");
  if (!email || !emailOk(email)) return bad("Enter an email like name@example.com");
  if (!phone || !phoneOk(phone)) return bad("Enter a phone number with the country code");
  if (!when) return bad("Tell us roughly when you'd like to travel");
  if (b.consent !== true) return bad("Please agree to the privacy notice so we can contact you");
  const destinations = Array.isArray(b.destinations) ? b.destinations.map((d) => txt(d, 60)).filter((d): d is string => !!d).slice(0, 10) : [];
  if (!destinations.length) return bad("Choose at least one place");

  const ref = makeRef("RQ");
  try {
    await rest("trip_requests", {
      method: "POST", prefer: "return=minimal",
      body: {
        ref, trip_type: txt(b.tripType, 40), destinations, when_text: when, flexibility: txt(b.flexibility, 60),
        departing: txt(b.departing, 60), hotel_level: txt(b.hotel, 40),
        adults: int(b.adults, 1, 40, 2), children: int(b.children, 0, 40, 0), infants: int(b.infants, 0, 40, 0),
        budget: txt(b.budget, 40), currency: txt(b.currency, 10), notes: txt(b.notes, 2000),
        name, email: email.toLowerCase(), phone, contact_pref: txt(b.contactPref, 40),
      },
    });
    return Response.json({ ok: true, ref });
  } catch (e) { return failed(e); }
}
