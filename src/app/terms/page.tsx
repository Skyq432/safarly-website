import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Booking terms · Safarly Travels", description: "How booking with Safarly Travels works: provisional bookings, payments, changes and cancellations." };

export default function Page() {
  return (
    <LegalPage title="Booking terms">
      <p>These terms explain how booking a trip with Safarly Travels works. Please read them before you book.</p>

      <h2>1. Booking on this website</h2>
      <p>When you book on this website you make a <b>provisional booking</b>. It holds your request, not a confirmed place. You do not pay anything and you do not give passport details on the website. Our team contacts you to confirm availability, rooms and the price.</p>

      <h2>2. Confirming your place</h2>
      <p>Your place is confirmed when we send you a booking confirmation and you pay the deposit we agree with you. The confirmation sets out the trip, the travellers, the price and the payment dates.</p>

      <h2>3. Payments</h2>
      <p>We send you payment instructions directly. The balance is due before departure, on the date shown in your confirmation. Please only pay using the details we send you, and contact us on WhatsApp if anything looks different.</p>

      <h2>4. Visas</h2>
      <p>We help you prepare and apply for the visas your trip needs. The decision is always made by the authorities of the country you visit, so we cannot guarantee that a visa will be granted or how long it will take.</p>

      <h2>5. Changes by Safarly</h2>
      <p>If we need to change or postpone a trip, we contact everyone booked on it directly and explain your options.</p>

      <h2 id="cancellation">6. Cancelling your booking</h2>
      <p>You can cancel a provisional booking at any time, free of charge, before you pay a deposit. After that, the cancellation terms for your trip are set out in your booking confirmation, which you receive before you pay. To cancel, message us on WhatsApp or email <a href="mailto:admin@safarlytravels.com">admin@safarlytravels.com</a>.</p>

      <h2>7. Travel insurance</h2>
      <p>Travel insurance is not included in our trips. We strongly recommend that everyone travelling has it from the day the booking is confirmed.</p>

      <h2>8. Questions</h2>
      <p>If anything here is unclear, ask us before you book. We are happy to explain.</p>
    </LegalPage>
  );
}
