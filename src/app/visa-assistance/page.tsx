import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";

export const metadata: Metadata = { title: "Visa assistance: what you need for Saudi Arabia, Morocco, Albania and Qatar \u00b7 Safarly Travels", description: "We guide you through the visa steps for your trip. Decisions are made by the authorities, so no visa can be guaranteed." };

export default function Page() {
  return (
    <div className="page cpage ">
      <NavLight />

<main className="wrap">
<section className="vhero">
  <div className="vtxt">
    <div className="mono">Visa assistance · last checked 11 Dec 2026</div>
    <h1>Know what you need <b>before you fly.</b></h1>
    <p>Pick your passport and where you're going. We'll show what to check, what the rules say today, and where to confirm it officially.</p>
    <ul className="vtick"><li>Based on GOV.UK and official government sources</li><li>Written for British and Nigerian passports</li><li>We help with the steps, but the decision is always the authorities'</li></ul>
  </div>
  <div className="vcheck" id="vcheck" aria-live="polite">
    <div className="vc-head"><span className="vc-dot"></span>What do I need?</div>
    <div className="vc-sel">
      <label>My passport<select id="vPass"><option value="uk">British</option><option value="ng">Nigerian</option><option value="other">Another passport</option></select></label>
      <span className="vc-arrow">✈</span>
      <label>Going to<select id="vDest"><option value="sa">Saudi Arabia · Umrah</option><option value="ma">Morocco</option><option value="al">Albania</option><option value="qa">Qatar</option></select></label>
    </div>
    <div className="vc-res" id="vRes"></div>
  </div>
</section>

<section className="cs" id="checklist"><div className="mono">Before you apply</div><h2>Your 10-point <span>checklist</span></h2>
  <p className="lead">Tick as you go. Most delays and refusals come from one of these.</p>
  <div className="clist" id="clist">
    <label><input type="checkbox" /><span><b>Passport validity</b>Count from the day you come home, not the day you fly. Aim for at least 6 months left.</span></label>
    <label><input type="checkbox" /><span><b>Blank pages</b>Keep at least 2 empty pages for visas and stamps.</span></label>
    <label><input type="checkbox" /><span><b>Passport condition</b>Damaged, written-on or water-marked passports can be refused at the airport.</span></label>
    <label><input type="checkbox" /><span><b>Names match exactly</b>Your ticket, visa and passport must show the same name and spelling.</span></label>
    <label><input type="checkbox" /><span><b>The right visa type</b>Umrah, tourist and Hajj visas are different. Hajj always needs its own visa.</span></label>
    <label><input type="checkbox" /><span><b>Vaccinations for Umrah</b>Meningitis ACWY is required for Umrah. Travellers from Nigeria also need polio and yellow fever proof. See below.</span></label>
    <label><input type="checkbox" /><span><b>Return ticket and hotel</b>Many visas and border checks ask for both.</span></label>
    <label><input type="checkbox" /><span><b>Proof of funds and insurance</b>Bank statements and travel insurance are often requested.</span></label>
    <label><input type="checkbox" /><span><b>A photo that meets the rules</b>Plain light background, no glasses, recent. Wrong photos are a top reason for delay.</span></label>
    <label><input type="checkbox" /><span><b>Apply early</b>Allow several weeks, more for Ramadan and school holidays.</span></label>
  </div>
  <div className="cprog"><div className="bar"><i id="cBar"></i></div><span id="cTxt">0 of 10 ready</span></div>
</section>

<section className="cs" id="guides"><div className="mono">Destination guides</div><h2>What the rules <span>say today</span></h2>
  <div className="dtabs" role="tablist"><button className="on" data-g="sa">Saudi Arabia · Umrah</button><button data-g="ma">Morocco</button><button data-g="al">Albania</button><button data-g="qa">Qatar</button></div>
  <div className="gpanel on" id="g-sa">
    <div className="gcols">
      <div className="gcard"><small>British passport</small><ul>
        <li>You need an <b>eVisa or electronic visa waiver</b>, before you travel or on arrival at an international airport.</li>
        <li>Umrah is allowed on these <b>outside the Hajj season</b>. Hajj always needs a separate Hajj visa.</li>
        <li>Your passport needs <b>at least 6 months' validity</b> from arrival.</li>
        <li>To perform Umrah you also need an <b>Umrah permit (Nusuk)</b>. On our trips we arrange this for you.</li></ul></div>
      <div className="gcard"><small>Nigerian passport</small><ul>
        <li>Most Nigerian passport holders <b>can't use the online eVisa or visa on arrival</b>. The Umrah visa is applied for through a licensed agent with a Nusuk booking, or through the consulate.</li>
        <li>Holders of some valid UK, US or Schengen visas, or GCC residency, may qualify for other routes. <b>Check before you rely on it.</b></li>
        <li>Your passport needs <b>at least 6 months' validity</b>.</li></ul></div>
      <div className="gcard health"><small>Health rules for Umrah (Saudi Ministry of Health)</small><ul>
        <li><b>Meningitis ACWY</b>: required for every Umrah traveller aged 1 and over, at least 10 days before arrival.</li>
        <li><b>Polio</b>: travellers from Nigeria need a dose at least 4 weeks before departure.</li>
        <li><b>Yellow fever</b>: a certificate is needed if you travel from a country with yellow fever risk, such as Nigeria.</li>
        <li>Rules are updated each season. Check the Ministry of Health and TravelHealthPro before you go.</li></ul></div>
    </div>
    <div className="glinks"><a href="https://www.gov.uk/foreign-travel-advice/saudi-arabia/entry-requirements" target="_blank" rel="noopener">GOV.UK · Saudi entry requirements ↗</a><a href="https://www.gov.uk/foreign-travel-advice/saudi-arabia/pilgrimage" target="_blank" rel="noopener">GOV.UK · Hajj and Umrah ↗</a><a href="https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf" target="_blank" rel="noopener">Saudi Ministry of Health · Umrah rules ↗</a><a href="https://travelhealthpro.org.uk/factsheets/hajj-and-umrah" target="_blank" rel="noopener">TravelHealthPro · Hajj and Umrah ↗</a></div>
  </div>
  <div className="gpanel" id="g-ma">
    <div className="gcols">
      <div className="gcard"><small>British passport</small><ul>
        <li><b>No visa</b> for tourist visits of up to <b>90 days</b>.</li>
        <li>The Moroccan embassy advises a passport valid for <b>at least 3 months</b> on entry. We recommend 6 months to be safe.</li>
        <li>Make sure the border officer <b>stamps your passport</b>. Travellers without an entry stamp have had problems leaving.</li></ul></div>
      <div className="gcard"><small>Nigerian passport</small><ul>
        <li>A <b>visa is needed</b>.</li>
        <li>If you hold a valid UK, US or Schengen visa, you may be able to apply for Morocco's <b>e-visa</b> online. Otherwise apply at the embassy.</li>
        <li>Expect to show a return ticket, hotel booking and a passport with plenty of validity.</li>
        <li>Sources disagree on the details, so <b>always confirm on the official portal</b>.</li></ul></div>
    </div>
    <div className="glinks"><a href="https://www.gov.uk/foreign-travel-advice/morocco/entry-requirements" target="_blank" rel="noopener">GOV.UK · Morocco entry requirements ↗</a><a href="https://www.acces-maroc.ma" target="_blank" rel="noopener">Morocco official e-visa portal ↗</a></div>
  </div>
  <div className="gpanel" id="g-al">
    <div className="gcols">
      <div className="gcard"><small>British passport</small><ul>
        <li><b>No visa</b> for visits of up to <b>90 days in any 180</b>.</li>
        <li>Your passport should be valid for <b>at least 3 months after the day you leave</b> Albania, and issued within the last 10 years.</li></ul></div>
      <div className="gcard"><small>Nigerian passport</small><ul>
        <li>Usually a <b>visa or e-visa is needed</b>, applied for online before you travel.</li>
        <li>Some holders of valid multiple-entry UK, US or Schengen visas may be exempt. Sources conflict, so <b>check the official e-visa site</b> or the embassy.</li></ul></div>
    </div>
    <div className="glinks"><a href="https://www.gov.uk/foreign-travel-advice/albania/entry-requirements" target="_blank" rel="noopener">GOV.UK · Albania entry requirements ↗</a><a href="https://e-visa.al" target="_blank" rel="noopener">Albania official e-visa portal ↗</a></div>
  </div>
  <div className="gpanel" id="g-qa">
    <div className="gcols">
      <div className="gcard"><small>British passport</small><ul>
        <li>A <b>free visa waiver on arrival</b> for up to <b>30 days</b>, which can be extended through Qatar's Ministry of Interior before it runs out.</li>
        <li>The waiver is for tourism. Other purposes need a visa.</li>
        <li>Have <b>6 months' passport validity</b>, a return ticket and your hotel booking.</li></ul></div>
      <div className="gcard"><small>Nigerian passport</small><ul>
        <li>Apply for a <b>visa in advance</b> through Qatar's official <b>Hayya</b> platform.</li>
        <li>Usually needed: a passport valid 6 months, a digital photo, hotel booking, return ticket and proof of funds. Health insurance may be required.</li>
        <li>Reports of new restrictions in 2025 were denied by Qatar. Check Hayya for the current rules.</li></ul></div>
    </div>
    <div className="glinks"><a href="https://www.gov.uk/foreign-travel-advice/qatar/entry-requirements" target="_blank" rel="noopener">GOV.UK · Qatar entry requirements ↗</a><a href="https://hayya.qa" target="_blank" rel="noopener">Hayya · Qatar's official visa platform ↗</a></div>
  </div>
</section>

<section className="cs"><div className="two">
  <div className="box no"><h3>Why applications get delayed or refused</h3><ul><li>Passport too close to expiry, or damaged</li><li>A photo that doesn't meet the rules</li><li>Names spelled differently across documents</li><li>Missing bank statements, tickets or hotel bookings</li><li>Applying too late for busy seasons</li><li>A past overstay or refusal not mentioned</li></ul></div>
  <div className="box"><h3>How Safarly helps</h3><ul><li>For our Umrah trips we arrange the visa and Nusuk permit with you</li><li>We check your documents before anything is submitted</li><li>We send a clear list of what to prepare, and when</li><li>We keep you updated in My Booking until you have an answer</li></ul></div></div>
  <div className="note"><span>ⓘ</span><div><b>Rules change, sometimes with little notice.</b> This page was last checked on 11 December 2026. Always confirm on the official links above before you book or travel. No one, including Safarly, can guarantee a visa: the decision is made by the authorities.</div></div>
</section>
<section className="cs" style={{textAlign: "center"}}><a className="bigbtn" href="/contact" style={{display: "inline-block", width: "auto", padding: "16px 28px"}}>Ask us about your visa</a></section>

{<RequestBanner />}
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
