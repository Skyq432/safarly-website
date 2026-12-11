import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import TripCard from "@/components/TripCard";
import { tripBySlug, hasPrice, tripPhotos, type Trip } from "@/data/trips";
import { getTrips } from "@/lib/trips";

// places left, only when the Hub gives us the numbers
const seatsText = (t: Trip) => t.placesLeft ? (t.capacity ? `${t.placesLeft} of ${t.capacity} places left` : `${t.placesLeft} places left`) : "";
const seatsFill = (t: Trip) => t.placesLeft && t.capacity ? Math.round(100 * (1 - t.placesLeft / t.capacity)) : 85;

export async function generateStaticParams() {
  const trips = await getTrips();
  return trips.filter((t) => !t.onRequest).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/trips/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = tripBySlug(await getTrips(), slug);
  if (!t) return {};
  return { title: `${t.name} · ${t.typeLabel} from ${t.fromLabel} · Safarly Travels`, description: `${t.typeLabel}: ${t.where}, ${t.whenLabel}, from ${t.fromLabel}.`, openGraph: { images: [t.image] } };
}

const STATE: Record<string, string> = { open: "open", few: "few", sold: "sold", postponed: "post" };

export default async function TripPage({ params }: PageProps<"/trips/[slug]">) {
  const { slug } = await params;
  const trips = await getTrips();
  const t = tripBySlug(trips, slug);
  if (!t || t.onRequest) notFound();
  return (
    <div className="page" data-state={STATE[t.state]}>
      <NavLight />
<main className="wrap">
  <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/trips">Trips</a><span>/</span><a href={t.type === "umrah" ? "/umrah" : "/holidays"}>{t.typeLabel}</a><span>/</span><b>{t.name}</b></nav>

  {(() => {
    const photos = tripPhotos(t), shown = photos.slice(0, 4);
    return (
      <div className={`gal n${shown.length}`} aria-label="Trip photos" data-photos={JSON.stringify(photos.map((p) => p.src))}>
        {shown.map((p, i) => <div key={p.src} className={`g${i + 1}`} style={{backgroundImage: `url("${p.src}")`}}>{p.label && <span className="lab">{p.label}</span>}</div>)}
        {photos.length > 1 && <button className="all" type="button" data-open="0">See all {photos.length} photos</button>}
      </div>
    );
  })()}

  <div className="tlay">
    <article>
      <div className="ttl">
        <div className="pills"><span className="pillx">{t.typeLabel}</span><span className="pillx gold" id="stPill">{t.stateLabel}</span></div>
        <h1>{t.name}</h1>
        <p className="when">{t.dates ?? `${t.whenLabel} · ${t.where} · departs ${t.fromLabel}`}</p>
      </div>
      <div className="facts">
        <div className="fact"><i>✈</i><small>Flights</small><b>Return, included</b></div>
        <div className="fact"><i>⌂</i><small>Hotels</small><b>Close to the mosques</b></div>
        <div className="fact"><i>◐</i><small>Meals</small><b>Nigerian options</b></div>
        <div className="fact"><i>☾</i><small>Guide</small><b>Ustaz + Ziyarah</b></div>
      </div>

      <nav className="tabsT" aria-label="On this page"><a href="#overview" className="on">Overview</a><a href="#itinerary">Itinerary</a><a href="#hotels">Hotels</a><a href="#included">What&apos;s included</a><a href="#payments">Payments</a><a href="#faq">FAQ</a></nav>

      {t.type === "umrah" ? (<><section className="sec" id="overview"><h2>Overview</h2>
        <p>Spend the last ten nights of Ramadan in the two holy cities with a small group and an ustaz beside you. We start calmly in Madinah, with prayers at Masjid an-Nabawi and Ziyarah to Uhud and Quba, then travel to Makkah for Umrah and the final nights, including the search for Laylat al-Qadr.</p>
        <p>Everything is arranged for you: flights, transfers, hotels, Nigerian meal options and a guide who explains every step. First-timers, parents and families are welcome.</p>
      </section>

      <section className="sec" id="itinerary"><h2>Itinerary</h2>
        <div className="itin">
          <details className="iday" open><summary><span className="d">DAY 1</span>London → Madinah</summary><div className="body">Meet the group at Heathrow, fly to Madinah, transfer to the hotel and rest. Welcome talk with your ustaz in the evening.</div></details>
          <details className="iday"><summary><span className="d">DAY 2–4</span>Madinah and Ziyarah</summary><div className="body">Prayers at Masjid an-Nabawi. Guided Ziyarah to Uhud, Quba Mosque and other sites, at an easy pace.</div></details>
          <details className="iday"><summary><span className="d">DAY 5</span>Miqat, Makkah and Umrah</summary><div className="body">Ihram at the Miqat, coach to Makkah, then Umrah together with your ustaz: Tawaf and Sa'i, step by step.</div></details>
          <details className="iday"><summary><span className="d">DAY 6–10</span>The last nights in Makkah</summary><div className="body">Free time for worship in Masjid al-Haram, with group reminders and support. Optional Ziyarah in Makkah.</div></details>
          <details className="iday"><summary><span className="d">DAY 11</span>Makkah → London</summary><div className="body">Transfer to Jeddah airport and fly home together.</div></details>
        </div>
      </section>

      <section className="sec" id="hotels"><h2>Hotels</h2>
        <div className="hotels">
          <div className="hotel"><div className="im" style={{backgroundImage: "url(/media/madinah-poster.jpg)"}}></div><div className="in"><h3>Madinah · 4 nights</h3><p>4★ hotel a short walk from Masjid an-Nabawi. Hotel name confirmed with your booking.</p></div></div>
          <div className="hotel"><div className="im" style={{backgroundImage: "url(/media/makkah-desk.jpg)"}}></div><div className="in"><h3>Makkah · 6 nights</h3><p>Hotel close to Masjid al-Haram. Hotel name confirmed with your booking.</p></div></div>
        </div>
      </section>

      <section className="sec" id="included"><h2>What&apos;s included</h2>
        <div className="incl">
          <ul><li style={{display: "block", padding: "0"}}><h3>Included</h3></li><li>Return flights from London</li><li>Hotels in Madinah and Makkah</li><li>All airport and city transfers</li><li>Nigerian meal options</li><li>Ustaz guidance and Ziyarah</li><li>Visa guidance</li></ul>
          <ul className="no"><li style={{display: "block", padding: "0"}}><h3>Not included</h3></li><li>Travel insurance</li><li>Personal spending</li><li>Anything not listed as included</li></ul>
        </div>
        <div className="note"><span>ⓘ</span><div><b>Visa guidance.</b> We help you with each step of the visa application. The decision is made by the Saudi authorities, so we can't guarantee approval. <a href="/visa-assistance" style={{color: "#8f5d24", fontWeight: "600", textDecoration: "underline"}}>Official requirements</a></div></div>
      </section>

      <section className="sec" id="payments"><h2>Deposit, payments and cancellation</h2>
        <table className="paytab"><tbody><tr><th>Deposit</th><td>Paid after our team confirms your place</td></tr><tr><th>Balance</th><td>Due before departure. We give you the date when we confirm your place.</td></tr><tr><th>Payment</th><td>We send payment instructions. You never pay on this page.</td></tr><tr><th>Cancellation</th><td><a href="/terms#cancellation" style={{color: "#8f5d24", textDecoration: "underline"}}>Read the cancellation policy</a></td></tr></tbody></table>
      </section>

      <section className="sec faq" id="faq"><h2>FAQ</h2>
        <details><summary>Do I need my passport to book?</summary><p>No. You only need a few details to make a provisional booking. We ask for passports later, in a secure registration step.</p></details>
        <details><summary>Can I travel with children or my parents?</summary><p>Yes. Children and older travellers are welcome. Tell us about any needs when you book and we will plan around them.</p></details>
        <details><summary>Is the price fixed when I book?</summary><p>The price shown is a guide. Our team confirms availability and the final price with you before you pay anything.</p></details>
      </section>
    </>) : (<><section className="sec" id="overview"><h2>Overview</h2>
        <p>{t.where} with a small, friendly group and every detail handled: flights, transfers, stays and the experiences worth having.</p>
        <p>Come alone or with friends. Our team stays in touch from booking to the flight home.</p></section>
      <section className="sec" id="itinerary"><h2>Itinerary</h2>
        <div className="itin">
          <details className="iday" open><summary><span className="d">DAY 1</span>Arrival</summary><div className="body">Fly out together, transfer to your stay and settle in.</div></details>
          <details className="iday"><summary><span className="d">MIDDLE DAYS</span>Explore</summary><div className="body">Guided highlights and free time. The full day-by-day plan is confirmed with your booking.</div></details>
          <details className="iday"><summary><span className="d">LAST DAY</span>Home</summary><div className="body">Transfer to the airport and fly home together.</div></details>
        </div></section>
      <section className="sec" id="hotels"><h2>Where you stay</h2><p>Hand-picked stays. Names are confirmed with your booking.</p></section>
      <section className="sec" id="included"><h2>What&apos;s included</h2>
        <div className="incl">
          <ul><li style={{display: "block", padding: "0"}}><h3>Included</h3></li><li>Return flights</li><li>Accommodation</li><li>Airport transfers</li><li>Selected tours and activities</li></ul>
          <ul className="no"><li style={{display: "block", padding: "0"}}><h3>Not included</h3></li><li>Travel insurance</li><li>Personal spending</li><li>Anything not listed as included</li></ul>
        </div>
        <div className="note"><span>ⓘ</span><div><b>Visas.</b> Check what your passport needs on our <a href="/visa-assistance" style={{color: "#8f5d24", fontWeight: 600, textDecoration: "underline"}}>visa page</a>. We guide you, but the decision is always the authorities&apos;.</div></div></section>
      <section className="sec" id="payments"><h2>Deposit, payments and cancellation</h2>
        <table className="paytab"><tbody><tr><th>Deposit</th><td>Paid after our team confirms your place</td></tr><tr><th>Balance</th><td>Due before departure. We give you the date when we confirm your place.</td></tr><tr><th>Payment</th><td>We send payment instructions. You never pay on this page.</td></tr></tbody></table></section>
      <section className="sec faq" id="faq"><h2>FAQ</h2>
        <details><summary>Do I need my passport to book?</summary><p>No. A provisional booking only needs a few details. Passports come later, in a secure step.</p></details>
        <details><summary>Can I come on my own?</summary><p>Yes. Many travellers join alone and leave with new friends.</p></details>
      </section>
    </>)}</article>

    <aside className="bk" id="bookCard" aria-label="Book this trip">
      <div className="price"><small>{hasPrice(t) ? "from, per person" : "price"}</small><b className="amt">{t.priceLabel}</b><div className="basis">{hasPrice(t) ? "Sharing a room of 4 · child and infant prices on request" : "We confirm the price for your room type before you pay anything."}</div></div>
      <fieldset className="rooms"><legend className="sr">Room type</legend>
        <label><input type="radio" name="room" defaultChecked /> Room of 4 {hasPrice(t) && <b className="amt">{t.priceLabel}</b>}</label>
        <label><input type="radio" name="room" /> Room of 3</label>
        <label><input type="radio" name="room" /> Room of 2</label>
      </fieldset>
      <div className="seats" id="seats">{seatsText(t)}<div className="bar"><i style={{width: `${seatsFill(t)}%`}}></i></div></div>
      <div className="statebox sold" id="soldBox"><b>This trip is sold out.</b> Join the waiting list and we'll contact you if a place opens, or ask us about similar dates.</div>
      <div className="statebox post" id="postBox"><b>This trip has been postponed.</b> New dates will be announced here. If you had booked, our team will contact you directly.</div>
      <a className="bigbtn" id="bookBtn" href={`/trips/${t.slug}/book`}>Book this trip</a>
      <a className="ghostbtn" href="https://wa.me/447440618746" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg> Ask on WhatsApp</a>
      <p className="fine" id="bkFine"><b>Provisional booking:</b> no payment and no passport now. We confirm places and price with you first.</p>
    </aside>
  </div>

  <section className="similar" aria-labelledby="simH"><div className="mono" style={{fontSize: "11px", color: "#8f5d24"}}>You may also like</div><h2 id="simH" style={{fontSize: "30px", fontWeight: "600", marginTop: "6px"}}>Similar trips</h2>
    <div className="tgrid">{trips.filter((x) => x.slug !== t.slug && !x.onRequest).slice(0, 3).map((x) => <TripCard key={x.slug} t={x} />)}</div>
  </section>
</main>

<div className="mbar" id="mbar"><div><small>{hasPrice(t) ? "from, per person" : "price"}</small><b className="amt">{t.priceLabel}</b></div><a href={`/trips/${t.slug}/book`} id="mBook">Book this trip</a></div>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
