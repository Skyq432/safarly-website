import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";
import TripCard from "@/components/TripCard";
import { umrahPicks, umrahMore } from "@/data/trips";
import { getTrips } from "@/lib/trips";

export const metadata: Metadata = { title: "Umrah from London and Lagos \u00b7 group and personalised \u00b7 Safarly Travels", description: "Group and personalised Umrah from London and Lagos with an ustaz, hotels close to the mosques and Nigerian meals." };

export default async function Page() {
  const trips = await getTrips();
  return (
    <div className="page cpage">
      <NavLight />

<main className="wrap">
<section className="chero" aria-label="Umrah with Safarly">
  <div className="hbox">
    <div className="slab"><div className="glow"></div><svg className="flight" viewBox="0 0 1296 530" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 420 C 300 300, 520 470, 800 260 S 1150 90, 1310 140" fill="none" stroke="#dea253" strokeOpacity=".35" strokeWidth="1.4" strokeDasharray="2 10"/></svg>
      <div className="hcopy">
        <span className="badge"><b>★ 4.9</b> 50 Google reviews from our pilgrims</span>
        <h1>Umrah, <b>planned with care.</b></h1>
        <p>Group and personalised Umrah from London and Lagos. An ustaz, hotels close to the mosques and food like home, every time.</p>
        <form className="csearch" aria-label="Find a trip">
        <div className="cf"><span className="ic">◎</span><label>Umrah type<select aria-label="Umrah type"><option>Group Umrah</option><option>Personalised Umrah</option><option>Ramadan Umrah</option></select></label></div>
        <div className="cf"><span className="ic">◷</span><label>When<select aria-label="When"><option>Any month</option><option>Jan 2027</option><option>Feb 2027</option><option>Mar 2027</option><option>Apr 2027</option><option>Jun 2027</option><option>Aug 2027</option></select></label></div>
        <div className="cf"><span className="ic">✈</span><label>Departing from<select aria-label="Departing from"><option>London</option><option>Lagos</option><option>Abuja</option></select></label></div>
        <button className="go" type="submit">Find trips</button></form>
      </div>
    </div>
    <div className="bo" aria-hidden="true"><img className="tower" src="/media/makkah-desk-fg.webp" alt="" /><div className="fade"></div></div>
    <div className="hchip" style={{left: "47%", top: "20%"}}><i>◐</i><div>Food like home<small>Nigerian meals on Umrah</small></div></div>
    <div className="hchip" style={{right: "5%", top: "40%"}}><i>⌂</i><div>Close to the mosques<small>hotels we choose</small></div></div>
  </div>
  <div className="ctrust"><div className="it"><span className="dot">★</span><div><b>4.9 on Google</b>50 reviews</div></div><span className="sep"></span><div className="it"><span className="dot">✈</span><div><b>UK &amp; Nigeria</b>departures</div></div><span className="sep"></span><div className="it"><span className="dot">☾</span><div><b>Ustaz-guided</b>Umrah &amp; Ziyarah</div></div><span className="sep"></span><div className="it"><span className="dot">♡</span><div><b>Like family</b>from booking to home</div></div></div>
</section>

<section className="cs" id="ways"><div className="mono">Two ways to go</div><h2>Choose your <span>Umrah</span></h2>
  <div className="ways">
    <div className="way" id="group"><div className="im" style={{backgroundImage: "url(/media/card_umbrellas.jpg)"}}></div><div className="in"><h3><small>Join a guided group</small>Group Umrah</h3>
      <ul><li>Fixed dates through the year, including Ramadan</li><li>An ustaz with the group, every step</li><li>Shared rooms of 2, 3 or 4</li><li>Nigerian meal options</li><li>From London and Lagos</li></ul><a className="tbtn" href="#trips-list">See group dates →</a></div></div>
    <div className="way" id="personal"><div className="im" style={{backgroundImage: "url(/media/card_tawaf.jpg)"}}></div><div className="in"><h3><small>Your dates, your hotel</small>Personalised Umrah</h3>
      <ul><li>Travel when it suits you</li><li>Choose your hotel level</li><li>Private transfers</li><li>Ideal for families and parents</li><li>A guide if you'd like one</li></ul><a className="tbtn" href="/request-a-trip">Request a personalised Umrah →</a></div></div>
  </div>
</section>

<section className="cs" id="trips-list"><div id="utrips"></div><div className="mono">Upcoming departures</div><h2>Upcoming <span>Umrah trips</span></h2>
  <div className="tgrid" style={{marginTop: "28px"}}>{umrahPicks(trips).map((t) => <TripCard key={t.slug} t={t} />)}</div>
  {umrahMore(trips) > 0 && <p className="seeall"><a href="/trips">See all Umrah dates ({umrahMore(trips) + 2}) →</a></p>}
</section>

<section className="cs"><div className="mono">Included as standard</div><h2>Everything <span>arranged for you</span></h2>
  <div className="std">
    <div><i>✈</i><p><b>Return flights</b><span>From London or Lagos, with the group.</span></p></div>
    <div><i>⌂</i><p><b>Hotels close to the mosques</b><span>Short walks in Madinah and Makkah.</span></p></div>
    <div><i>⇄</i><p><b>All transfers</b><span>Airport, hotels, Miqat and Ziyarah.</span></p></div>
    <div><i>◐</i><p><b>Nigerian meal options</b><span>Food like home, far from home.</span></p></div>
    <div><i>☾</i><p><b>Ustaz and Ziyarah</b><span>Every rite explained, step by step.</span></p></div>
    <div><i>✓</i><p><b>Visa guidance</b><span>We help with every step. Approval is decided by the Saudi authorities.</span></p></div>
  </div>
</section>

<section className="cs"><div className="mono">From our pilgrims</div><h2>★ 4.9 <span>on Google</span></h2>
  <div className="rgrid"><figure className="rev" style={{"--d": "0ms", "--r": "-2deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“What truly stood out for me was the sense of family they created among us.”</blockquote>
        <figcaption><i>AK</i><span><b>Abari K.</b><small>Group Umrah · Google review</small></span></figcaption></figure><figure className="rev" style={{"--d": "80ms", "--r": "1.5deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“From the day you book with them, they are always checking on you.”</blockquote>
        <figcaption><i>LA</i><span><b>Lateefat A.</b><small>Group Umrah · Google review</small></span></figcaption></figure><figure className="rev" style={{"--d": "240ms", "--r": "2deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Even as first-timers, we had a wonderful experience from start to finish.”</blockquote>
        <figcaption><i>AL</i><span><b>Abimbola L.</b><small>Umrah with her dad · Google review</small></span></figcaption></figure></div>
</section>

<section className="cs faq"><div className="mono">Questions</div><h2>Umrah <span>FAQ</span></h2>
  <details><summary>Is Umrah with Safarly right for first-timers?</summary><p>Yes. Your ustaz explains each step before you do it, and the team stays with the group throughout.</p></details>
  <details><summary>Can I bring my children or parents?</summary><p>Yes. Tell us about any needs when you book, and we plan rooms, transfers and pace around them.</p></details>
  <details><summary>Do I need my passport to book?</summary><p>No. A provisional booking only needs a few details. Passports come later, in a secure registration step.</p></details>
  <details><summary>Can you guarantee my visa?</summary><p>No one can. We guide you through every step, but the decision is made by the Saudi authorities.</p></details>
</section>

{<RequestBanner />}
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
