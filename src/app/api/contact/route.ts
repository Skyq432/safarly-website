import { rest } from "@/lib/db";
import { body, bad, failed, txt, emailOk } from "@/lib/forms";

/* Contact form → contact_messages */
export async function POST(req: Request) {
  const b = await body(req);
  if (!b) return bad("Something went wrong with the form. Please try again.");
  if (txt(b.website)) return Response.json({ ok: true }); // spam trap

  const name = txt(b.name, 120), email = txt(b.email, 200), message = txt(b.message, 4000);
  if (!name || name.length < 2) return bad("Enter your name");
  if (!email || !emailOk(email)) return bad("Enter an email like name@example.com");
  if (!message || message.length < 3) return bad("Write a short message");
  if (b.consent !== true) return bad("Please agree to the privacy notice so we can reply");

  try {
    await rest("contact_messages", {
      method: "POST", prefer: "return=minimal",
      body: { name, email: email.toLowerCase(), phone: txt(b.phone, 40), topic: txt(b.topic, 60), message },
    });
    return Response.json({ ok: true });
  } catch (e) { return failed(e); }
}
