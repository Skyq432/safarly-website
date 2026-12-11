import type { Metadata } from "next";
import Script from "next/script";
import NavHome from "@/components/NavHome";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";
import TripCard from "@/components/TripCard";
import { homePicks, globeTrips } from "@/data/trips";
import { getTrips } from "@/lib/trips";

export const metadata: Metadata = { title: "Safarly Travels · Umrah, group trips and holidays", description: "Group and personalised Umrah, girls' and guys' trips and family holidays from London and Lagos, planned with care." };

export default async function Home() {
  const trips = await getTrips();
  return (
    <div className="home">
      <NavHome />
<main id="top">
<section id="story" aria-label="Your journey with Safarly">
  <div className="pin" id="pin"><div className="stage" id="stage">
    <div className="sun" id="sun"></div>
    <div className="planet" id="planet"></div>
    <canvas id="globe" aria-hidden="true"></canvas>

    <div className="hero" id="hero">
      <div className="kicker mono" id="kicker">Umrah · Group trips · Holidays <span className="desk-only" style={{display: "inline"}}>— from London &amp; Lagos</span></div>
      <div className="your desk-only" id="your">Your</div>
      <h1 className="word desk-only" id="wordD" aria-label="Your journey, planned with care">
        <span className="warmR" data-d="-1">J</span><span className="gspot" id="spotD"></span><span className="warmL" data-d="1">U</span><span data-d="1">R</span><span data-d="1">N</span><span data-d="1">E</span><span data-d="1">Y</span>
      </h1>
      <div className="planned desk-only" id="plannedD"><b>planned with care.</b></div>
      <div className="phone-only" id="spotP" style={{position: "absolute"}}></div>
      <div className="word phone-only" id="wordP" aria-hidden="true">
        <span data-i="0">J</span><span data-i="1">O</span><span data-i="2">U</span><span data-i="3">R</span><span data-i="4">N</span><span data-i="5">E</span><span data-i="6">Y</span>
      </div>
      <div className="planned phone-only" id="plannedP" style={{color: "rgba(255,255,255,.85)"}}>Your journey, <b>planned with care.</b></div>
    </div>

    <form className="pass" id="pass" aria-label="Find a trip">
      <div className="main">
        <div className="pr">
          <label className="f"><span className="l mono">From</span><span className="v" id="fromV">LHR</span><span className="s" id="fromS">London ▾</span>
            <select id="fromSel" aria-label="Departing from"><option value="LHR|London">London Heathrow</option><option value="LOS|Lagos">Lagos</option><option value="ABV|Abuja">Abuja</option></select></label>
          <div className="route"><i></i><button type="button" className="swap" id="swap" aria-label="Swap"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b9803d" strokeWidth="2" strokeLinecap="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg></button><i></i></div>
          <label className="f" style={{textAlign: "left"}}><span className="l mono">To</span><span className="v" id="toV">MED</span><span className="s" id="toS">Madinah ▾</span>
            <select id="toSel" aria-label="Going to"><option value="MED|Madinah">Madinah</option><option value="JED|Makkah">Makkah (via Jeddah)</option><option value="RAK|Marrakech">Marrakech</option><option value="ANY|Anywhere">Anywhere</option></select></label>
        </div>
        <div className="sep"></div>
        <label className="f sm"><span className="l mono">Trip</span><span className="v" id="tripV">Group Umrah ▾</span>
          <select id="tripSel" aria-label="Trip type"><option>Group Umrah</option><option>Personalised Umrah</option><option>Girls' Trip</option><option>Guys' Trip</option><option>Family holiday</option></select></label>
        <label className="f sm"><span className="l mono">When</span><span className="v" id="whenV">Any month ▾</span>
          <select id="whenSel" aria-label="When"><option>Any month</option><option>Jan 2027</option><option>Feb 2027</option><option>Mar 2027 (Ramadan)</option><option>Apr 2027</option><option>May 2027</option><option>Jun 2027</option></select></label>
        <div className="row2"><div className="f"><span className="l mono">Trip</span><span className="v" style={{fontSize: "14px", fontWeight: "600"}} id="tripV2">Group Umrah ▾</span></div><div className="f"><span className="l mono">When</span><span className="v" style={{fontSize: "14px", fontWeight: "600"}} id="whenV2">Any month ▾</span></div></div>
        <button type="button" className="go findTrips">Find trips →</button>
      </div>
      <button type="button" className="stub findTrips"><b>Find trips →</b><span className="bar"></span></button>
    </form>
    <div className="trust" id="trust"><span><em>★</em> <b>4.9</b> on Google · 50 reviews</span><span>UK &amp; Nigeria departures</span><span>Nigerian meals on Umrah</span><span>Guided by an ustaz</span></div>
    <div className="cue mono" id="cue">Scroll to fly ↓</div>

    {/* landing: aeroplane window */}
    <div className="cabin" id="cabin"></div>
    <div className="day" id="day"></div>
    <div className="win" id="win">
      <div className="clouds" id="clouds"></div>
      <img className="poster" id="poster" src="/media/madinah-poster.jpg" alt="" />
      <video id="vid" src="/media/madinah.mp4" muted loop playsInline preload="metadata" poster="/media/madinah-poster.jpg"></video>
      <div className="shade" id="wshade"></div>
    </div>
    <div className="chap" id="chap">
      <div className="kick mono" id="cKick">02 · Madinah al-Munawwarah · Saudi Arabia</div>
      <div className="big" id="cBig">Madinah</div>
      <div className="line" id="cLine">Your first steps into <b>Masjid an-Nabawi</b>, together with your group and an ustaz beside you.</div>
      <div className="chip" id="cChip1"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1206" strokeWidth="1.8"><path d="M4 21V5l8-2v18M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/></svg></i><div>Hotel near the mosque<small>chosen for short walks</small></div></div>
      <div className="chip" id="cChip2"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1206" strokeWidth="1.8"><path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></svg></i><div>Ziyarah with an ustaz<small>Uhud, Quba and more</small></div></div>
      <a className="card" id="cCard" href="/trips/ramadan-umrah-2027"><div className="top"><span className="pill">Group Umrah</span><span className="pill g">6 places left</span></div><h3>Ramadan Umrah · last 10 nights</h3><div className="d">Madinah + Makkah · from London</div><div className="row"><div className="pr"><small>price</small><b>On request</b></div><span className="btn">View trip →</span></div></a>
    </div>
    {/* chapter 03: Makkah (navy) */}
    <div className="mk" id="mk">
      <div className="mkscene" id="mkScene">
        <picture><source media="(max-width:760px)" srcSet="/media/makkah-phone.jpg" /><img className="mkbg" src="/media/makkah-desk.jpg" alt="The clock tower above Masjid al-Haram in Makkah at dusk" /></picture>
        <div className="mkword" id="mkWord" aria-hidden="true">MAKKAH</div>
        <picture><source media="(max-width:760px)" srcSet="/media/makkah-phone-fg.webp" /><img className="mkfg" src="/media/makkah-desk-fg.webp" alt="" /></picture>
      </div>
      <div className="mkshade"></div>
    </div>
    <div className="chapM" id="chapM">
      <div className="route mono" id="mRoute"><span>MED</span><i><b id="mPlane">✈</b></i><span>MAKKAH</span></div>
      <div className="kick mono" id="mKick">03 · Makkah al-Mukarramah · Saudi Arabia</div>
      <h2 className="sr">Makkah</h2>
      <div className="line" id="mLine">Then on to Makkah. Your <b>Umrah, step by step</b>, at a calm pace, with your ustaz and your group.</div>
      <div className="chip" id="mChip1"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1206" strokeWidth="1.8"><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="5"/></svg></i><div>Every rite explained<small>Tawaf, Sa'i, step by step</small></div></div>
      <div className="chip" id="mChip2"><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1206" strokeWidth="1.8"><path d="M4 11h16a8 8 0 0 1-16 0zM12 3c-1 1.5 1 2.5 0 4M8 4c-1 1.5 1 2.5 0 4M16 4c-1 1.5 1 2.5 0 4"/></svg></i><div>Food like home<small>Nigerian meals on Umrah</small></div></div>
      <a className="card" id="mCard" href="/trips/umrah-february-2027-lagos"><div className="top"><span className="pill">Group Umrah</span><span className="pill g">Booking open</span></div><h3>Umrah · 10 nights</h3><div className="d">Makkah + Madinah · from Lagos</div><div className="row"><div className="pr"><small>price</small><b>On request</b></div><span className="btn">View trip →</span></div></a>
    </div>
    {/* chapter 04: Marrakech (light). A Moroccan arch grows out of the navy and opens onto a light page. */}
    <div className="mar" id="mar">
      <div className="marcards" id="marCards">
        <div className="mcard" id="mcSouk" style={{backgroundImage: "url(/media/mar-souk.jpg)"}} role="img" aria-label="Lanterns in the Marrakech souk"></div>
        <div className="mcard" id="mcTea" style={{backgroundImage: "url(/media/mar-tea.jpg)"}} role="img" aria-label="Mint tea on a rooftop with the Koutoubia minaret"></div>
        <div className="mcard" id="mcDesert" style={{backgroundImage: "url(/media/mar-desert.jpg)"}} role="img" aria-label="A desert camp near Marrakech at sunset"></div>
      </div>
      <div className="marwrap" id="marWrap"><div className="rim"></div><div className="ph" id="marPh"></div></div>
    </div>
    <div className="chapR" id="chapR">
      <div className="kick mono" id="rKick">04 · Marrakech · Morocco</div>
      <h2 className="big" id="rBig">Marrakech</h2>
      <div className="line" id="rLine">Girls' Trips and Guys' Trips: <b>riads, souks and desert nights</b>, planned for your group from start to finish.</div>
      <div className="tags" id="rTags"><span>Girls' Trips</span><span>Guys' Trips</span><span>Private &amp; family</span></div>
      <a className="card" id="rCard" href="/trips/marrakech-girls-trip-april-2027"><div className="top"><span className="pill">Girls' Trip</span><span className="pill g">4 places left</span></div><h3>Marrakech · 5 nights</h3><div className="d">Riad stay + desert camp · from London</div><div className="row"><div className="pr"><small>price</small><b>On request</b></div><span className="btn">View trip →</span></div></a>
    </div>
    {/* chapter 05: Explore (navy). The globe returns with every published trip; the list drives it. */}
    <div className="exp" id="exp"><canvas id="globe2" aria-hidden="true"></canvas></div>
    <div className="chapE" id="chapE">
      <div className="kick mono" id="eKick">05 · Explore · upcoming trips</div>
      <h2 className="big" id="eBig">Where to <span>next?</span></h2>
      <div className="tabs" id="eTabs" role="tablist"><button className="on" data-f="all">All trips</button><button data-f="LON">From London</button><button data-f="LAG">From Lagos</button></div>
      <ul className="tlist" id="eList"></ul>
    </div>
    <div className="sunrise" id="sunrise"><div className="glow" id="sunGlow"></div></div>
    <div className="grain"></div>
  </div></div>
</section>

<section className="after static-ch" aria-label="Madinah">
  <div className="mono">02 · Madinah</div><h2>Madinah <span>with Safarly</span></h2>
  <p className="s">Lite mode: the same chapters as simple sections, no animation.</p>
</section>
<section className="after static-ch dark" aria-label="Makkah">
  <div className="mono">03 · Makkah</div><h2>Makkah <span>with Safarly</span></h2>
  <p className="s">Your Umrah, step by step, at a calm pace, with your ustaz and your group.</p>
</section>
<section className="after static-ch" aria-label="Marrakech">
  <div className="mono">04 · Marrakech</div><h2>Marrakech <span>with Safarly</span></h2>
  <p className="s">Girls' Trips and Guys' Trips: riads, souks and desert nights, planned for your group.</p>
</section>

<section className="lp trips" id="trips" aria-labelledby="tripsH">
  <div className="head rv"><div><div className="mono">Upcoming departures</div><h2 id="tripsH">Upcoming <span>trips</span></h2></div>
    <div className="filters" role="tablist" aria-label="Filter trips"><button className="on" data-f="all">All</button><button data-f="umrah">Umrah</button><button data-f="girls">Girls' Trips</button><button data-f="guys">Guys' Trips</button><button data-f="family">Family</button></div></div>
  <div className="tgrid">{homePicks(trips).map((t, i) => <TripCard key={t.slug} t={t} reveal={i} />)}</div>
  <div className="more rv"><a className="btnL" href="/trips">See all trips →</a><span>Can't see your dates? <a href="/request-a-trip">Request a trip</a></span></div>
</section>

<section className="lp how" id="how" aria-labelledby="howH">
  <div className="head rv center"><div className="mono">How booking works</div><h2 id="howH">Four calm <span>steps</span></h2>
    <p className="s">No passport needed to start. Our team confirms every booking with you before you pay.</p></div>
  <div className="steps" id="steps">
    <svg className="fline" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path id="fpath" d="M20 90 C 250 10, 420 120, 600 60 S 950 0, 1180 70" fill="none" stroke="#dea253" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round"/><path id="fdone" d="M20 90 C 250 10, 420 120, 600 60 S 950 0, 1180 70" fill="none" stroke="#dea253" strokeWidth="2.4" strokeLinecap="round"/></svg>
    <div className="plane" id="fplane" aria-hidden="true">&#9992;</div>
    <div className="step rv" style={{"--d": "0ms"} as React.CSSProperties}><i>1</i><h3>Find your trip</h3><p>Pick a published trip, or tell us your own dates.</p></div>
    <div className="step rv" style={{"--d": "120ms"} as React.CSSProperties}><i>2</i><h3>Book provisionally</h3><p>Send a few details. You get a provisional reference straight away.</p></div>
    <div className="step rv" style={{"--d": "240ms"} as React.CSSProperties}><i>3</i><h3>We confirm with you</h3><p>We check places and contact you. Pay your deposit to secure your seat.</p></div>
    <div className="step rv" style={{"--d": "360ms"} as React.CSSProperties}><i>4</i><h3>Register and travel</h3><p>Finish passports and final details in My Booking. Then pack.</p></div>
  </div>
</section>

<section className="lp reviews" id="reviews" aria-labelledby="revH">
  <div className="head rv center"><div className="mono">Reviews</div><h2 id="revH"><span className="g">★</span> 4.9 on Google <span>· 50 reviews</span></h2>
    <p className="s">Real words from real travellers. Count as of 21 Oct 2026, to re-check before launch.</p></div>
  <div className="rgrid">
      <figure className="rev rv" style={{"--d": "0ms", "--r": "-2deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“What truly stood out for me was the sense of family they created among us.”</blockquote>
        <figcaption><i>AK</i><span><b>Abari K.</b><small>Group Umrah · Google review</small></span></figcaption></figure>
      <figure className="rev rv" style={{"--d": "80ms", "--r": "1.5deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“From the day you book with them, they are always checking on you.”</blockquote>
        <figcaption><i>LA</i><span><b>Lateefat A.</b><small>Group Umrah · Google review</small></span></figcaption></figure>
      <figure className="rev rv" style={{"--d": "160ms", "--r": "-1deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“It felt like having a trusted friend planning the trip instead of just a travel agent.”</blockquote>
        <figcaption><i>CO</i><span><b>Chukwuebuka O.</b><small>Morocco · Google review</small></span></figcaption></figure>
      <figure className="rev rv" style={{"--d": "240ms", "--r": "2deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Even as first-timers, we had a wonderful experience from start to finish.”</blockquote>
        <figcaption><i>AL</i><span><b>Abimbola L.</b><small>Umrah with her dad · Google review</small></span></figcaption></figure>
      <figure className="rev rv" style={{"--d": "320ms", "--r": "-1.5deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“What I appreciated most was the personal touch.”</blockquote>
        <figcaption><i>HS</i><span><b>Hassan S.</b><small>Group Umrah · Google review</small></span></figcaption></figure>
      <figure className="rev rv" style={{"--d": "400ms", "--r": "1deg"} as React.CSSProperties}><div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Everything was so well organised, from the itinerary to the accommodation.”</blockquote>
        <figcaption><i>FK</i><span><b>Fatima K.</b><small>Girls' trip, Morocco · Google review</small></span></figcaption></figure>
  </div>
  <div className="more rv center"><a className="btnL" href="https://www.google.com/search?q=Safarly+Travels+reviews" target="_blank" rel="noopener">Read all reviews on Google →</a></div>
</section>

{<RequestBanner />}


</main>

<div className="index mono" id="index" aria-label="Chapters">
  <span className="prog" id="iprog"></span>
  <button data-go="0" className="on"><span>01</span><span>London</span></button>
  <button data-go="0.28"><span>02</span><span>Madinah</span></button>
  <button data-go="0.485"><span>03</span><span>Makkah</span></button>
  <button data-go="0.695"><span>04</span><span>Marrakech</span></button>
  <button data-go="0.9"><span>05</span><span>Explore</span></button>
</div>
<button className="skip mono" id="skip">Skip to trips →</button>
<div className="storybars" id="bars"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div>
<div className="mini" id="mini"><span><b id="mFrom">LHR</b> → <b id="mTo">MED</b> <span className="dim">· <span id="mTrip">Group Umrah</span></span></span><button className="go findTrips">Find trips</button></div>


      <Footer />
      <script id="tripsData" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(globeTrips(trips)).replace(/</g, "\\u003c") }} />
      <Script src="/js/home.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
