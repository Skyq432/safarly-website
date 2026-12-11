import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";
import TripCard from "@/components/TripCard";
import { holidayPicks, holidayMore } from "@/data/trips";
import { getTrips } from "@/lib/trips";

export const metadata: Metadata = { title: "Girls' Trips, Guys' Trips and family holidays \u00b7 Safarly Travels", description: "Girls' Trips, Guys' Trips and private family holidays to Morocco, Albania, Qatar and more, planned with care." };

export default async function Page() {
  const trips = await getTrips();
  return (
    <div className="page cpage">
      <NavLight />

<main className="wrap">
<section className="phero" aria-label="Holidays with Safarly">
  <div className="pcopy">
    <span className="badge light"><b>★ 4.9</b> Girls' Trips · Guys' Trips · Family</span>
    <h1>Holidays together, <b>planned with <em>care.</em></b></h1>
    <p>Riads in Marrakech, the Albanian coast, Doha and more. Travel with a small group or just your family, with every detail handled.</p>
    <form className="csearch light" aria-label="Find a holiday" style={{marginTop: "26px"}}>
      <div className="cf"><span className="ic">◎</span><label>Trip type<select aria-label="Trip type"><option>Girls' Trip</option><option>Guys' Trip</option><option>Family holiday</option><option>Private holiday</option></select></label></div>
      <div className="cf"><span className="ic">◷</span><label>When<select aria-label="When"><option>Any month</option><option>Apr 2027</option><option>Jun 2027</option><option>Aug 2027</option></select></label></div>
      <div className="cf"><span className="ic">✈</span><label>From<select aria-label="Departing from"><option>London</option><option>Lagos</option><option>Abuja</option></select></label></div>
      <button className="go" type="submit">Find trips</button></form>
  </div>
  <div className="stack" aria-hidden="true">
    <svg viewBox="0 0 660 560" preserveAspectRatio="none"><path d="M30 470 C 160 380, 260 520, 380 360 S 560 120, 640 70" fill="none" stroke="#dea253" strokeWidth="1.6" strokeDasharray="2 9" strokeLinecap="round"/></svg>
    <span className="pplane">&#9992;</span>
    <div className="post p1"><div className="ph" style={{backgroundImage: "url(/media/trip-riad.jpg)"}}></div><div className="cap"><b>Marrakech</b><span>Riads &amp; souks</span></div><i className="stamp">MA<small>MOROCCO</small></i></div>
    <div className="post p2"><div className="ph" style={{backgroundImage: "url(/media/trip-albania.jpg)"}}></div><div className="cap"><b>Albania</b><span>The coast</span></div><i className="stamp">AL<small>ALBANIA</small></i></div>
    <div className="post p3"><div className="ph" style={{backgroundImage: "url(/media/mar-desert.jpg)"}}></div><div className="cap"><b>Agafay</b><span>Desert nights</span></div><i className="stamp">MA<small>MOROCCO</small></i></div>
    <div className="post p4"><div className="ph" style={{backgroundImage: "url(/media/trip-doha.jpg)"}}></div><div className="cap"><b>Doha</b><span>City &amp; sea</span></div><i className="stamp">QA<small>QATAR</small></i></div>
  </div>
</section>
  <div className="ctrust"><div className="it"><span className="dot">★</span><div><b>4.9 on Google</b>50 reviews</div></div><span className="sep"></span><div className="it"><span className="dot">✈</span><div><b>UK &amp; Nigeria</b>departures</div></div><span className="sep"></span><div className="it"><span className="dot">♡</span><div><b>Small groups</b>travel with new friends</div></div><span className="sep"></span><div className="it"><span className="dot">⌂</span><div><b>Tailor-made</b>for families</div></div></div>


<section className="cs" id="ways"><div className="mono">Three ways to travel</div><h2>Pick your <span>kind of trip</span></h2>
  <div className="ways three">
    <div className="way"><div className="im" style={{backgroundImage: "url(/media/trip-riad.jpg)"}}></div><div className="in"><h3><small>With the girls</small>Girls' Trips</h3><p>Riads, souks, spa days and desert nights, with a group of women who travel like you.</p><a className="tbtn" href="#trips-list">See Girls' Trips →</a></div></div>
    <div className="way"><div className="im" style={{backgroundImage: "url(/media/trip-albania.jpg)"}}></div><div className="in"><h3><small>With the guys</small>Guys' Trips</h3><p>Coasts, mountains and city nights, planned so the group just turns up and enjoys it.</p><a className="tbtn" href="#trips-list">See Guys' Trips →</a></div></div>
    <div className="way"><div className="im" style={{backgroundImage: "url(/media/trip-doha.jpg)"}}></div><div className="in"><h3><small>Just your people</small>Private &amp; family</h3><p>Your dates and your pace, for families, couples and friends. We plan it around you.</p><a className="tbtn" href="/request-a-trip">Request a trip →</a></div></div>
  </div>
</section>

<section className="cs" id="trips-list"><div className="mono">Upcoming departures</div><h2>Upcoming <span>holidays</span></h2>
  <div className="tgrid" style={{marginTop: "28px"}}>{holidayPicks(trips).map((t) => <TripCard key={t.slug} t={t} />)}</div>
  {holidayMore(trips) > 0 && <p className="seeall"><a href="/trips">See all holidays ({holidayMore(trips) + holidayPicks(trips).length}) →</a></p>}
</section>

<section className="cs"><div className="mono">Where we go</div><h2>Destinations</h2>
  <div className="dests">
    <a className="dest" href="#trips-list" style={{backgroundImage: "url(/media/mar-desert.jpg)"}}><b><small>Riads, souks, the desert</small>Morocco</b></a>
    <a className="dest" href="#trips-list" style={{backgroundImage: "url(/media/trip-albania.jpg)"}}><b><small>Beaches and mountains</small>Albania</b></a>
    <a className="dest" href="#trips-list" style={{backgroundImage: "url(/media/trip-doha.jpg)"}}><b><small>City and desert</small>Qatar</b></a>
    <a className="dest ask" href="/request-a-trip"><b>Somewhere else?</b><span>Request a trip →</span></a>
  </div>
</section>

<section className="cs"><div className="mono">From our travellers</div><h2>★ 4.9 <span>on Google</span></h2>
  <div className="rgrid"><figure className="rev" style={{"--d": "160ms", "--r": "-1deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“It felt like having a trusted friend planning the trip instead of just a travel agent.”</blockquote>
        <figcaption><i>CO</i><span><b>Chukwuebuka O.</b><small>Morocco · Google review</small></span></figcaption></figure><figure className="rev" style={{"--d": "400ms", "--r": "1deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Everything was so well organised, from the itinerary to the accommodation.”</blockquote>
        <figcaption><i>FK</i><span><b>Fatima K.</b><small>Girls' trip, Morocco · Google review</small></span></figcaption></figure><figure className="rev"><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Communication was also constant to make sure we had the best experience.”</blockquote><figcaption><i>S</i><span><b>Suleiman</b><small>Morocco · Google review</small></span></figcaption></figure></div>
</section>

{<RequestBanner />}
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
