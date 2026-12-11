import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";

export const metadata: Metadata = { title: "Contact Safarly Travels \u00b7 WhatsApp, phone and email", description: "WhatsApp, call or email Safarly Travels in the UK and Nigeria." };

export default function Page() {
  return (
    <div className="page cpage contact">
      <NavLight />

<main className="wrap">

<section className="bandN" style={{paddingBottom: "130px"}}><div className="in"><div className="mono">Contact</div><h1>Talk to <b>a real person.</b></h1><p>WhatsApp is the fastest way to reach us. You can also call, email or send the form below.</p></div></section>
<div className="ccards">
  <div className="ccard"><small>UK · WhatsApp</small><b>United Kingdom</b><a className="l" href="tel:+447440618746">+44 7440 618746</a><a className="l" href="tel:+447988784397">+44 7988 784397</a><span>Tap to chat on WhatsApp</span></div>
  <div className="ccard"><small>Nigeria</small><b>Nigeria</b><a className="l" href="tel:+2348022359681">+234 802 235 9681</a><a className="l" href="tel:+2348179494378">+234 817 949 4378</a><span>Call or WhatsApp</span></div>
  <div className="ccard"><small>Email &amp; social</small><b>Write to us</b><a className="l" href="mailto:admin@safarlytravels.com">admin@safarlytravels.com</a><a className="l" href="https://www.instagram.com/safarly_travels/" target="_blank" rel="noopener">@safarly_travels</a><span>Instagram for trip photos and news</span></div>
</div>
<div className="cform">
  <form className="fcard" id="cform" noValidate>
    <div className="errsum" id="errSum" role="alert" tabIndex={-1}><h2>Please check these details</h2><ul id="errList"></ul></div>
    <h2 style={{fontSize: "22px"}}>Send us a message</h2><p className="sub">We usually reply within one working day.</p>
    <div className="grid2">
      <div className="fld"><label htmlFor="fname">Your name</label><input id="fname" autoComplete="name" /><span className="err" id="fname-e">Enter your name</span></div>
      <div className="fld"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" /><span className="err" id="email-e">Enter an email like name@example.com</span></div>
      <div className="fld"><label htmlFor="phone">Phone / WhatsApp <span className="hint">optional</span></label><input id="phone" type="tel" autoComplete="tel" placeholder="+44 …" /></div>
      <div className="fld"><label htmlFor="topic">Topic</label><select id="topic"><option>A trip I'd like to book</option><option>My booking</option><option>Visa question</option><option>Something else</option></select></div>
    </div>
    <div className="fld" style={{marginTop: "16px"}}><label htmlFor="msg">Message</label><textarea id="msg"></textarea><span className="err" id="msg-e">Write a short message</span></div>
    <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="chk" id="termsL"><input type="checkbox" id="terms" /> <span>I agree to the <a href="/privacy" target="_blank">privacy notice</a>, so Safarly can reply to me.</span></label>
    <span className="err" id="terms-e" style={{display: "none", color: "#b33a3a", fontSize: "13px", marginLeft: "32px"}}>Please agree to the privacy notice so we can reply</span>
    <button className="bigbtn" type="submit" id="cbtn" style={{marginTop: "20px"}}>Send message</button>
    <div className="sent" id="csent" role="status">✓ Message sent. Thank you, we'll reply soon.</div>
  </form>
  <aside><div className="hours"><h3>When we're around</h3><p>WhatsApp is the quickest way to reach us. Every message gets a reply from a real person.</p>
    <table><tbody><tr><td>WhatsApp</td><td>Fastest reply</td></tr><tr><td>Email</td><td>Within one working day</td></tr><tr><td>Phone</td><td>Working hours</td></tr></tbody></table></div>
    <a className="talk" href="https://wa.me/447440618746" target="_blank" rel="noopener" style={{marginTop: "16px"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg><div><b>Fastest: WhatsApp</b><span>+44 7440 618746</span></div></a></aside>
</div>
<div className="end"></div>
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
