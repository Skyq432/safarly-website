import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { tripBySlug } from "@/data/trips";
import { getTrips } from "@/lib/trips";

export async function generateStaticParams() {
  const trips = await getTrips();
  return trips.filter((t) => !t.onRequest).map((t) => ({ slug: t.slug }));
}

export const metadata: Metadata = { title: "Provisional booking · Safarly Travels", robots: { index: false } };

export default async function BookPage({ params }: PageProps<"/trips/[slug]/book">) {
  const { slug } = await params;
  const t = tripBySlug(await getTrips(), slug);
  if (!t || t.onRequest) notFound();
  return (
    <div className="page">
<nav className="top light bnav" id="nav">
  <a href="/" aria-label="Safarly Travels home"><img className="logo dark" src="/logo_safarly.png" alt="Safarly Travels" style={{display: "block"}} /></a>
  <div className="right"><span style={{color: "#5e6f7b", fontSize: "14px"}} className="desk-help">Need help?</span><a className="ico" href="https://wa.me/447440618746" target="_blank" rel="noopener" aria-label="WhatsApp us" style={{width: "auto", padding: "0 14px", borderRadius: "999px", gap: "8px", color: "#0b1c28", fontSize: "14px", fontWeight: "500"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b9803d" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg> WhatsApp us</a></div>
</nav>

<main className="wrap" id="formView">
  <div className="bhead">
    <a href={`/trips/${t.slug}`} style={{fontSize: "14px", color: "#5e6f7b"}}>← Back to the trip</a>
    <div className="mono" style={{fontSize: "11px", color: "#8f5d24", marginTop: "18px"}}>Provisional booking</div>
    <h1>Book: {t.name}</h1>
    <div className="warn">ⓘ This is a request, not a confirmed booking. No payment and no passport details now.</div>
    <div className="stepper" aria-label="Progress"><div className="on" id="st1"><i>1</i>Lead booker</div><div id="st2"><i>2</i>Travellers</div><div id="st3"><i>3</i>Check and send</div></div>
  </div>

  <div className="blay">
    <form id="bform" noValidate>
      <div className="soldmsg" id="soldMsg" role="alert" tabIndex={-1}><h2>Sorry, this trip has just sold out</h2>Places ran out while you were filling in the form. Nothing you typed is lost: you can <b>join the waiting list</b> with the same details, or ask us on WhatsApp about similar dates.<div style={{marginTop: "12px"}}><button type="button" className="bigbtn dark" style={{width: "auto", display: "inline-block", padding: "12px 20px", margin: "0"}} id="waitBtn">Join the waiting list</button></div></div>
      <div className="errsum" id="errSum" role="alert" tabIndex={-1}><h2>Please check these details</h2><ul id="errList"></ul></div>

      <section className="fcard" aria-labelledby="h1s"><h2 id="h1s"><i>1</i>Lead booker</h2><p className="sub">The person we'll contact about this booking.</p>
        <div className="grid2">
          <div className="fld"><label htmlFor="fname">Full name</label><input id="fname" name="fname" autoComplete="name" aria-describedby="fname-e" /><span className="err" id="fname-e">Enter your full name</span></div>
          <div className="fld"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" aria-describedby="email-e" /><span className="err" id="email-e">Enter an email like name@example.com</span></div>
          <div className="fld"><label htmlFor="phone">Phone / WhatsApp <span className="hint">with country code</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+44 …" aria-describedby="phone-e" /><span className="err" id="phone-e">Enter a phone number with the country code, like +44 7…</span></div>
          <div className="fld"><label htmlFor="country">Country you live in</label><select id="country" name="country" autoComplete="country-name"><option>United Kingdom</option><option>Nigeria</option><option>Ireland</option><option>Other</option></select></div>
        </div>
      </section>

      <section className="fcard" aria-labelledby="h2s"><h2 id="h2s"><i>2</i>Who is travelling?</h2><p className="sub">First and last names as you'd like us to use them. Passport details come later.</p>
        <div className="counts">
          <div className="count"><div><b>Adults</b><small>12+</small></div><div className="ctl"><button type="button" data-k="ad" data-d="-1" aria-label="Fewer adults">−</button><output id="n-ad" aria-live="polite">1</output><button type="button" data-k="ad" data-d="1" aria-label="More adults">+</button></div></div>
          <div className="count"><div><b>Children</b><small>2–11</small></div><div className="ctl"><button type="button" data-k="ch" data-d="-1" aria-label="Fewer children">−</button><output id="n-ch" aria-live="polite">0</output><button type="button" data-k="ch" data-d="1" aria-label="More children">+</button></div></div>
          <div className="count"><div><b>Infants</b><small>under 2</small></div><div className="ctl"><button type="button" data-k="in" data-d="-1" aria-label="Fewer infants">−</button><output id="n-in" aria-live="polite">0</output><button type="button" data-k="in" data-d="1" aria-label="More infants">+</button></div></div>
        </div>
        <p className="sub" style={{fontSize: "13px", marginTop: "10px"}}>Up to 20 travellers. For a bigger group, WhatsApp us.</p>
        <label className="chk"><input type="checkbox" id="leadTrav" defaultChecked /> I'm travelling too (traveller 1 is me)</label>
        <div id="travs"></div>
        <div className="fld" style={{marginTop: "18px"}}><label htmlFor="notes">Anything we should know? <span className="hint">optional</span></label><textarea id="notes" placeholder="Wheelchair, dietary needs, travelling with parents, room requests…"></textarea></div>
      </section>

      <section className="fcard" aria-labelledby="h3s"><h2 id="h3s"><i>3</i>Check and send</h2>
        <label className="chk" id="termsL"><input type="checkbox" id="terms" aria-describedby="terms-e" /> <span>I agree to the <a href="/terms" target="_blank">booking terms</a> and the <a href="/privacy" target="_blank">privacy notice</a>.</span></label>
        <span className="err" id="terms-e" style={{display: "none", color: "#b33a3a", fontSize: "13px", marginLeft: "32px"}}>Please agree to the booking terms to send your request</span>
        <label className="chk"><input type="checkbox" id="news" /> <span>Send me trip updates and offers (optional)</span></label>
        <button type="submit" className="bigbtn" id="sendBtn" style={{marginTop: "22px"}}>Send provisional booking</button>
        <p className="sub" style={{fontSize: "13px", textAlign: "center", marginTop: "10px"}}>No payment is taken. Our team contacts you to confirm.</p>
      </section>
    </form>

    <aside className="sumc" aria-label="Your trip">
      <div className="im" style={{backgroundImage: `url(${t.image})`}}></div>
      <div className="in"><h3>{t.name}</h3><div className="meta">{t.whenLabel} · from {t.fromLabel}</div>
        <div className="lines" id="lines"></div>
        <p className="fine">Our team confirms availability and the price with you before any payment.</p>
      </div>
    </aside>
  </div>
</main>

<main className="wrap recv" id="recvView" tabIndex={-1} aria-live="polite">
  <div className="tick">✓</div>
  <h1>Request received</h1>
  <div className="ref"><small>Your provisional reference</small><b id="refNo">SP-0000</b></div>
  <p className="notyet">This is <b>not a confirmed booking yet</b>. We've sent a copy to <b id="refMail">your email</b>.</p>
  <ol className="next">
    <li className="done"><i>✓</i><div><b>Request received</b><span>Your details are with our team.</span></div></li>
    <li><i>2</i><div><b>We check places and price</b><span>We contact you by phone or WhatsApp, usually within one working day.</span></div></li>
    <li><i>3</i><div><b>We send payment instructions</b><span>Pay the deposit by the agreed method to secure your places.</span></div></li>
    <li><i>4</i><div><b>Complete your registration</b><span>A secure link for passports and traveller details.</span></div></li>
    <li><i>5</i><div><b>Booking confirmed</b><span>Your official booking reference arrives from us.</span></div></li>
  </ol>
  <div className="btns"><a className="p" href="https://wa.me/447440618746" target="_blank" rel="noopener">WhatsApp us</a><a className="s" href="/#trips">Back to trips</a></div>
</main>


      <Script src="/js/site.js" strategy="afterInteractive" />
    </div>
  );
}
