import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";
import TripCard from "@/components/TripCard";
import { getTrips } from "@/lib/trips";

export const metadata: Metadata = { title: "Explore all trips \u00b7 Umrah, Girls' and Guys' Trips, holidays \u00b7 Safarly Travels", description: "Every published Safarly trip in one place: filter by trip type, departure city and month." };

export default async function Page() {
  const trips = await getTrips();
  return (
    <div className="page cpage ">
      <NavLight />

<main className="wrap">

<section className="bandN"><div className="in"><div className="mono">Explore trips</div><h1>Where to <b>next?</b></h1><p>Every trip we have published, in one place. Filter by trip type, where you fly from and when.</p></div></section>
<div className="fbar" role="search" aria-label="Filter trips">
  <div className="chips" id="fType"><button className="on" data-v="all">All</button><button data-v="umrah">Umrah</button><button data-v="girls">Girls' Trips</button><button data-v="guys">Guys' Trips</button><button data-v="family">Family</button></div>
  <span className="sp"></span>
  <label className="sr" htmlFor="fFrom">Departing from</label><select id="fFrom"><option value="all">From anywhere</option><option value="LON">From London</option><option value="LAG">From Lagos</option><option value="ABV">From Abuja</option></select>
  <label className="sr" htmlFor="fMonth">Month</label><select id="fMonth"><option value="all">Any month</option><option value="2027-02">Feb 2027</option><option value="2027-03">Mar 2027</option><option value="2027-04">Apr 2027</option><option value="2027-05">May 2027</option><option value="2027-06">Jun 2027</option><option value="2027-08">Aug 2027</option><option value="2027-10">Oct 2027</option></select>
  <label className="sr" htmlFor="fSort">Sort</label><select id="fSort"><option value="soon">Soonest first</option><option value="late">Latest first</option></select>
</div>
<p className="rescount" id="resCount" aria-live="polite"><b>8 trips</b> match</p>
<div className="tgrid" id="eGrid" style={{marginTop: "18px"}}>{trips.map((t) => <TripCard key={t.slug} t={t} />)}</div>
<div className="empty" id="eEmpty"><b>No trips match those filters yet</b><p>Try another month or city, or tell us what you'd like and we'll plan it.</p><a className="tbtn" href="/request-a-trip" style={{display: "inline-block", marginTop: "16px"}}>Request a trip →</a></div>
{<RequestBanner />}
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
