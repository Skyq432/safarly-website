import type { Metadata } from "next";
import Script from "next/script";
import NavLight from "@/components/NavLight";
import Footer from "@/components/Footer";
import RequestBanner from "@/components/RequestBanner";

export const metadata: Metadata = { title: "Questions and answers \u00b7 Safarly Travels", description: "Answers about booking, payments, Umrah, holidays, visas and My Booking." };

export default function Page() {
  return (
    <div className="page cpage ">
      <NavLight />

<main className="wrap">

<section className="bandL"><div className="in" style={{maxWidth: "680px", position: "relative", zIndex: "2"}}><div className="mono">Help</div><h1>Questions? <b>Answers.</b></h1><p>Search, or pick a topic. Can't find it? WhatsApp us and a real person will reply.</p>
  <label className="fsearch"><span>⌕</span><input id="fq" type="search" placeholder="Search, e.g. passport, deposit, food" aria-label="Search questions" /></label></div></section>
<div className="fcats" id="fcats"><button className="on" data-c="all">All topics</button><button data-c="Booking">Booking</button><button data-c="Payments">Payments</button><button data-c="Umrah">Umrah</button><button data-c="Holidays">Holidays</button><button data-c="Visas">Visas</button><button data-c="My Booking">My Booking</button></div>
<section className="faq faqL" id="faqL"><h3 data-c="Booking">Booking</h3><details data-c="Booking"><summary>Do I need my passport to book?</summary><p>No. A provisional booking only needs a few details. We ask for passports later, in a secure registration step.</p></details><details data-c="Booking"><summary>Is my booking confirmed straight away?</summary><p>No. You get a provisional reference first. Our team checks places and price, then confirms with you before you pay.</p></details><details data-c="Booking"><summary>Can I book for my family or a group?</summary><p>Yes. Add everyone on the booking form. For more than 20 travellers, WhatsApp us.</p></details><h3 data-c="Payments">Payments</h3><details data-c="Payments"><summary>When do I pay?</summary><p>Only after our team confirms your places. You pay a deposit first, then the balance before departure.</p></details><details data-c="Payments"><summary>Can I pay in naira?</summary><p>Prices can be shown in pounds or naira. We confirm the payment method and currency with you.</p></details><details data-c="Payments"><summary>What if I need to cancel?</summary><p>Our cancellation policy explains what happens. Read it before you pay, and ask us if anything is unclear.</p></details><h3 data-c="Umrah">Umrah</h3><details data-c="Umrah"><summary>Is Umrah with Safarly right for first-timers?</summary><p>Yes. Your ustaz explains each step before you do it, and the team stays with the group.</p></details><details data-c="Umrah"><summary>Are the hotels close to the mosques?</summary><p>We choose hotels a short walk from the mosques. The hotel name is confirmed with your booking.</p></details><details data-c="Umrah"><summary>What food is provided?</summary><p>Nigerian meal options are part of our Umrah trips, so you can eat food that feels like home.</p></details><h3 data-c="Holidays">Holidays</h3><details data-c="Holidays"><summary>Who are Girls' and Guys' Trips for?</summary><p>Adults who want to travel with a small, friendly group. You can come alone or with friends.</p></details><details data-c="Holidays"><summary>Can you plan a private holiday?</summary><p>Yes. Use Request a Trip, tell us your dates and who's travelling, and we'll send you a plan and quote.</p></details><h3 data-c="Visas">Visas</h3><details data-c="Visas"><summary>Can you guarantee my visa?</summary><p>No one can. We guide you through every step, but the decision is made by the authorities.</p></details><details data-c="Visas"><summary>Which visas do you help with?</summary><p>Mainly Saudi Arabia for Umrah, and guidance for the holidays we plan. Ask us about your trip.</p></details><h3 data-c="My Booking">My Booking</h3><details data-c="My Booking"><summary>How do I see my booking?</summary><p>Go to My Booking, enter your email and booking reference, and we send you a secure sign-in link.</p></details><details data-c="My Booking"><summary>Can anyone else see my booking?</summary><p>No. You only ever see your own booking and travellers.</p></details><p className="empty" id="fEmpty"><b>No answer found</b>Try another word, or <a href="/contact" style={{color: "#8f5d24", fontWeight: "600"}}>ask us directly</a>.</p></section>
{<RequestBanner />}
</main>

      <Footer />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/menu.js" strategy="afterInteractive" />
    </div>
  );
}
