import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy notice · Safarly Travels", description: "How Safarly Travels uses and protects your information." };

export default function Page() {
  return (
    <LegalPage title="Privacy notice">
      <p>This notice explains what information Safarly Travels collects when you use this website, why we collect it and what you can ask us to do with it.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>When you request a trip or send a message:</b> your name, email, phone or WhatsApp number, and the trip details you give us (dates, destinations, group size, budget and any notes).</li>
        <li><b>When you book a trip:</b> the names of the people travelling, meal preferences and anything you tell us about their needs. We do not ask for passport details on this website.</li>
        <li><b>When you open My Booking:</b> your email and booking reference, so we can send you a secure link.</li>
      </ul>

      <h2>Why we use it</h2>
      <p>Only to reply to you, plan and confirm your trip, arrange flights, hotels, transfers and visas you ask us to help with, and keep you updated about your booking. We never sell your information.</p>

      <h2>Who we share it with</h2>
      <p>Only the airlines, hotels, transport and visa services needed for your trip, and the service that sends our emails. Each of them may only use it for that purpose.</p>

      <h2>How long we keep it</h2>
      <p>For as long as we need it to arrange your trip and meet our legal and accounting duties. Enquiries that do not become a booking are deleted when they are no longer needed.</p>

      <h2>Your rights</h2>
      <p>You can ask to see the information we hold about you, to correct it, or to delete it. Email <a href="mailto:admin@safarlytravels.com">admin@safarlytravels.com</a>. If you are unhappy with how we handle your information, you can also contact the Information Commissioner&apos;s Office (ICO) in the UK.</p>

      <h2 id="cookies">Cookies</h2>
      <p>Essential cookies keep the site and your bookings working. Analytics cookies are only used if you agree, and never record personal details. You can change your choice at any time with the Cookies link at the bottom of every page.</p>
    </LegalPage>
  );
}
