import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";

export const metadata: Metadata = { title: "Request a Trip \u00b7 tailor-made Umrah and holidays \u00b7 Safarly Travels", description: "Tell us about your dream trip: personalised Umrah, family or private holidays. We plan it and send you a quote." };

export default function Page() {
  return (
    <div className="page">
      <NavLight />

<header className="rhero">
  <div className="rimg" style={{backgroundImage: "url(/media/mar-riad.jpg)"}}></div>
  <div className="rtxt wrap"><div className="mono">Request a trip · tailor-made</div><h1>Tell us about your <span>dream trip</span></h1>
    <p>Your dates, your group, your pace. We plan it and send you a quote. No price or availability is promised until we confirm it with you.</p></div>
</header>

<main className="wrap" id="rqView">
  <div className="blay" style={{marginTop: "-40px", position: "relative"}}>
    <form id="rform" noValidate>
      <div className="errsum" id="errSum" role="alert" tabIndex={-1}><h2>Please check these details</h2><ul id="errList"></ul></div>
      <section className="fcard" aria-labelledby="r1"><h2 id="r1"><i>1</i>Your trip</h2>
        <fieldset className="opts" id="ttype"><legend className="lbl">What kind of trip?</legend>
          <label><input type="radio" name="tt" defaultValue="umrah" defaultChecked /><span>☾ Personalised Umrah</span></label>
          <label><input type="radio" name="tt" defaultValue="family" /><span>⌂ Family holiday</span></label>
          <label><input type="radio" name="tt" defaultValue="private" /><span>♡ Private holiday</span></label>
          <label><input type="radio" name="tt" defaultValue="group" /><span>✦ Group trip</span></label>
          <label><input type="radio" name="tt" defaultValue="other" /><span>… Something else</span></label>
        </fieldset>
        <fieldset className="opts multi" id="dests" style={{marginTop: "20px"}}><legend className="lbl">Where to? <span className="hint">choose one or more</span></legend>
          <label><input type="checkbox" defaultValue="Makkah & Madinah" defaultChecked /><span>Makkah &amp; Madinah</span></label>
          <label><input type="checkbox" defaultValue="Morocco" /><span>Morocco</span></label>
          <label><input type="checkbox" defaultValue="Turkey" /><span>Turkey</span></label>
          <label><input type="checkbox" defaultValue="Albania" /><span>Albania</span></label>
          <label><input type="checkbox" defaultValue="Qatar" /><span>Qatar</span></label>
          <label><input type="checkbox" defaultValue="Somewhere else" /><span>Somewhere else</span></label>
        </fieldset>
        <div className="grid2">
          <div className="fld"><label htmlFor="when">When? <span className="hint">month or dates</span></label><input id="when" placeholder="e.g. April 2027, or 10–20 April" aria-describedby="when-e" /><span className="err" id="when-e">Tell us roughly when you'd like to travel</span></div>
          <div className="fld"><label htmlFor="flex">How flexible?</label><select defaultValue="± a few days" id="flex"><option>Exact dates</option><option>± a few days</option><option>Any time</option></select></div>
          <div className="fld"><label htmlFor="from">Departing from</label><select id="from"><option>London</option><option>Manchester</option><option>Birmingham</option><option>Lagos</option><option>Abuja</option><option>Somewhere else</option></select></div>
          <div className="fld"><label htmlFor="hotel">Hotel level</label><select defaultValue="4★" id="hotel"><option>No preference</option><option>3★</option><option>4★</option><option>5★</option></select></div>
        </div>
      </section>

      <section className="fcard" aria-labelledby="r2"><h2 id="r2"><i>2</i>Who and budget</h2>
        <div className="counts">
          <div className="count"><div><b>Adults</b><small>12+</small></div><div className="ctl"><button type="button" data-k="ad" data-d="-1" aria-label="Fewer adults">−</button><output id="n-ad" aria-live="polite">2</output><button type="button" data-k="ad" data-d="1" aria-label="More adults">+</button></div></div>
          <div className="count"><div><b>Children</b><small>2–11</small></div><div className="ctl"><button type="button" data-k="ch" data-d="-1" aria-label="Fewer children">−</button><output id="n-ch" aria-live="polite">0</output><button type="button" data-k="ch" data-d="1" aria-label="More children">+</button></div></div>
          <div className="count"><div><b>Infants</b><small>under 2</small></div><div className="ctl"><button type="button" data-k="in" data-d="-1" aria-label="Fewer infants">−</button><output id="n-in" aria-live="polite">0</output><button type="button" data-k="in" data-d="1" aria-label="More infants">+</button></div></div>
        </div>
        <div className="grid2">
          <div className="fld"><label htmlFor="budget">Budget per person <span className="hint">optional</span></label><input id="budget" inputMode="numeric" placeholder="e.g. 2,000" /></div>
          <div className="fld"><label htmlFor="curr">Currency</label><select id="curr"><option>£ GBP</option><option>₦ NGN</option><option>Other</option></select></div>
        </div>
        <div className="fld" style={{marginTop: "16px"}}><label htmlFor="notes">Anything else? <span className="hint">optional</span></label><textarea id="notes" placeholder="The purpose of the trip, food, mobility needs, places you must see…"></textarea></div>
      </section>

      <section className="fcard" aria-labelledby="r3"><h2 id="r3"><i>3</i>Your details</h2>
        <div className="grid2">
          <div className="fld"><label htmlFor="fname">Your name</label><input id="fname" autoComplete="name" aria-describedby="fname-e" /><span className="err" id="fname-e">Enter your name</span></div>
          <div className="fld"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" aria-describedby="email-e" /><span className="err" id="email-e">Enter an email like name@example.com</span></div>
          <div className="fld"><label htmlFor="phone">Phone / WhatsApp <span className="hint">with country code</span></label><input id="phone" type="tel" autoComplete="tel" placeholder="+44 …" aria-describedby="phone-e" /><span className="err" id="phone-e">Enter a phone number with the country code, like +44 7…</span></div>
          <div className="fld"><label htmlFor="contact">Best way to reach you</label><select id="contact"><option>WhatsApp</option><option>Phone call</option><option>Email</option></select></div>
        </div>
        <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" tabIndex={-1} autoComplete="off" /></div>
        <label className="chk" id="termsL"><input type="checkbox" id="terms" aria-describedby="terms-e" /> <span>I agree to the <a href="/privacy" target="_blank">privacy notice</a>, so Safarly can contact me about this request.</span></label>
        <span className="err" id="terms-e" style={{display: "none", color: "#b33a3a", fontSize: "13px", marginLeft: "32px"}}>Please agree to the privacy notice so we can contact you</span>
        <button type="submit" className="bigbtn" id="sendBtn" style={{marginTop: "22px"}}>Send my request</button>
      </section>
    </form>

    <aside className="rside">
      <div className="sumc"><div className="in">
        <div className="mono" style={{fontSize: "10.5px", color: "#8f5d24"}}>What happens next</div>
        <ol className="mini3"><li><i>1</i><div><b>We read your request</b><span>Usually within one working day.</span></div></li><li><i>2</i><div><b>We call or WhatsApp you</b><span>To shape the plan together.</span></div></li><li><i>3</i><div><b>You get a quote</b><span>With a secure link to accept it.</span></div></li></ol>
      </div></div>
      <figure className="rev" style={{marginTop: "16px", background: "#fff"}}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“It felt like having a trusted friend planning the trip instead of just a travel agent.”</blockquote><figcaption><i>CO</i><span><b>Chukwuebuka O.</b><small>Tailor-made Morocco · Google review</small></span></figcaption></figure>
      <a className="talk" href="https://wa.me/447440618746" target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg><div><b>Rather talk?</b><span>WhatsApp us on +44 7440 618746</span></div></a>
    </aside>
  </div>
</main>

<main className="wrap recv" id="recvView" tabIndex={-1} aria-live="polite">
  <div className="tick">✓</div>
  <h1>Request sent</h1>
  <div className="ref"><small>Your request number</small><b id="refNo">RQ-0000</b></div>
  <p className="notyet">Thank you, <b id="rqName">friend</b>. We'll contact you on <b id="rqHow">WhatsApp</b>, usually within one working day. Nothing is booked or charged yet.</p>
  <div className="btns"><a className="p" href="https://wa.me/447440618746" target="_blank" rel="noopener">WhatsApp us</a><a className="s" href="/#trips">See our trips</a></div>
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
