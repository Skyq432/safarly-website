import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";

export const metadata: Metadata = { title: "My Booking \u00b7 Safarly Travels", description: "Safarly Travels customer pages." };

export default function Page() {
  return (
    <div className="page" data-mb="out">
      <NavLight />



<main className="wrap mbv" id="mbOut">
  <div className="signin">
    <div className="sl">
      <div className="mono" style={{fontSize: "11px", color: "#8f5d24"}}>My Booking</div>
      <h1>See your booking, <span>any time</span></h1>
      <p>Check what's confirmed, what you've paid, what's left to do, and your travel documents. Only you can see your booking.</p>
      <ul className="perks"><li>Payment progress and what's due</li><li>Registration for each traveller</li><li>Tickets, vouchers and receipts</li><li>Updates from our team</li></ul>
    </div>
    <form className="fcard sr2" id="sform" noValidate>
      <h2 style={{fontSize: "22px"}}>Find your booking</h2>
      <p className="sub">Use the email you booked with and your booking reference.</p>
      <div className="fld" style={{marginTop: "18px"}}><label htmlFor="semail">Email</label><input id="semail" type="email" autoComplete="email" aria-describedby="semail-e" /><span className="err" id="semail-e">Enter the email you booked with</span></div>
      <div className="fld" style={{marginTop: "14px"}}><label htmlFor="sref">Booking reference <span className="hint">like SP-51Q9</span></label><input id="sref" autoComplete="off" style={{textTransform: "uppercase", fontFamily: "Consolas,monospace", letterSpacing: ".08em"}} aria-describedby="sref-e" /><span className="err" id="sref-e">Enter your reference, like SP-51Q9</span></div>
      <button className="bigbtn dark" type="submit" id="sbtn">Send me a secure sign-in link</button>
      <div className="sent" id="sent" role="status">✓ If those details match a booking, we've sent a sign-in link to <b id="sentTo"></b>. It works once and expires in 15 minutes.</div>
      <p className="fine" style={{fontSize: "12.5px", color: "#5f707c", marginTop: "14px", lineHeight: "1.5"}}>For your privacy we never say whether an email or reference exists.</p>
    </form>
  </div>
</main>

{/* 2. signed in: dashboard */}
<main className="wrap mbv" id="mbIn">
  <div className="dhead">
    <div><div className="mono" style={{fontSize: "11px", color: "#8f5d24"}}>My Booking · signed in as Aisha Bello</div>
      <h1>Ramadan Umrah, last 10 nights</h1>
      <p className="meta">Booking <b>SF-24817</b> · 12–22 March 2027 · 3 travellers</p></div>
    <a className="ghostbtn" href="#" id="signOut" style={{width: "auto", padding: "10px 18px"}}>Sign out</a>
  </div>

  <ol className="track" aria-label="Booking progress">
    <li className="done"><i>✓</i><b>Requested</b><span>10 Dec</span></li>
    <li className="done"><i>✓</i><b>Confirmed</b><span>11 Dec</span></li>
    <li className="done"><i>✓</i><b>Deposit paid</b><span>14 Dec</span></li>
    <li className="now"><i>4</i><b>Registration</b><span>2 of 3 done</span></li>
    <li><i>5</i><b>Ready to travel</b><span>12 Mar</span></li>
  </ol>

  <div className="dcards">
    <div className="dcard"><small>Payments</small><div className="paid"><b>£—</b> paid of <b>£—</b></div><div className="bar"><i style={{width: "35%"}}></i></div><p>Balance <b>£—</b> due by <b>— Jan 2027</b></p><a className="bigbtn" href="#" style={{marginTop: "14px"}}>Pay balance</a><p className="fine2">Opens the payment provider's secure checkout.</p></div>
    <div className="dcard todo"><small>To do</small><h3>Complete registration</h3><p>Traveller 3 (Zainab) still needs passport details and a photo.</p><a className="bigbtn dark" href="#" style={{marginTop: "14px"}}>Continue registration</a><p className="fine2">Your secure link expires in 6 days.</p></div>
    <div className="dcard"><small>Help</small><h3>Questions?</h3><p>Message the team about anything on your trip.</p><a className="ghostbtn" href="https://wa.me/447440618746" target="_blank" rel="noopener">WhatsApp us</a><a className="ghostbtn" href="#">Send a message</a></div>
  </div>

  <nav className="tabsT dt" aria-label="Booking sections" role="tablist"><a href="#" className="on" data-t="trav">Travellers</a><a href="#" data-t="docs">Documents</a><a href="#" data-t="itin">Itinerary</a><a href="#" data-t="pay">Payments</a><a href="#" data-t="upd">Updates</a></nav>
  <section className="tpanel on" id="t-trav"><table className="ttab"><thead><tr><th>Name</th><th>Type</th><th>Registration</th><th>Uploads</th></tr></thead><tbody>
    <tr><td><b>Aisha Bello</b><small>Lead booker</small></td><td>Adult</td><td><span className="ok">Done</span></td><td>Passport ✓ · Photo ✓</td></tr>
    <tr><td><b>Musa Bello</b></td><td>Adult</td><td><span className="ok">Done</span></td><td>Passport ✓ · Photo ✓</td></tr>
    <tr><td><b>Zainab Bello</b></td><td>Child</td><td><span className="miss">Missing</span></td><td>—</td></tr></tbody></table></section>
  <section className="tpanel" id="t-docs"><ul className="docs"><li><i>PDF</i><div><b>Booking confirmation</b><span>11 Dec 2026</span></div><a href="#">Open</a></li><li><i>PDF</i><div><b>Deposit receipt</b><span>14 Dec 2026</span></div><a href="#">Open</a></li><li className="lock"><i>…</i><div><b>Flight tickets</b><span>Ready about 2 weeks before departure</span></div></li><li className="lock"><i>…</i><div><b>Hotel vouchers</b><span>Ready about 2 weeks before departure</span></div></li></ul><p className="fine2" style={{marginTop: "12px"}}>Files open through short-lived secure links.</p></section>
  <section className="tpanel" id="t-itin"><p className="fine2">Day-by-day plan, same as the trip page, with your hotel names and flight times once confirmed.</p></section>
  <section className="tpanel" id="t-pay"><table className="ttab"><thead><tr><th>Date</th><th>What</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>14 Dec 2026</td><td>Deposit</td><td>£—</td><td><span className="ok">Paid</span></td></tr><tr><td>— Jan 2027</td><td>Balance</td><td>£—</td><td><span className="due">Due</span></td></tr></tbody></table></section>
  <section className="tpanel" id="t-upd"><ul className="upd"><li><b>Hotel confirmed in Madinah</b><span>12 Dec · from the Safarly team</span></li><li><b>Deposit received, thank you</b><span>14 Dec · from the Safarly team</span></li><li><b>Pre-trip meeting on Zoom, 1 March</b><span>Coming soon</span></li></ul></section>
  <p className="privacy">ⓘ You only see your own booking and travellers. Changing the address in your browser never shows anyone else's booking.</p>
</main>

{/* 3. a link to someone else's booking */}
<main className="wrap mbv" id="mbNo">
  <div className="recv" style={{display: "block", paddingTop: "150px"}}>
    <div className="tick" style={{background: "#eef2f5", color: "#5e6f7b", boxShadow: "none"}}>?</div>
    <h1 style={{fontSize: "32px"}}>We couldn't open that booking</h1>
    <p className="notyet">The link may have expired, or the booking isn't on your account. For your privacy we don't show any details.</p>
    <div className="btns"><a className="p" href="#" id="backIn">Back to my booking</a><a className="s" href="https://wa.me/447440618746" target="_blank" rel="noopener">WhatsApp us</a></div>
  </div>
</main>


      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
