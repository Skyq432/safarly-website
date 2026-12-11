// Real Google reviews (quoted with first name + initial; owners' permission still needed before launch).
export interface Review { name: string; initials: string; trip: string; quote: string }
export const reviews: Record<string, Review> = {
  abari: { name: "Abari K.", initials: "AK", trip: "Group Umrah", quote: "What truly stood out for me was the sense of family they created among us." },
  lateefat: { name: "Lateefat A.", initials: "LA", trip: "Group Umrah", quote: "From the day you book with them, they are always checking on you." },
  chukwuebuka: { name: "Chukwuebuka O.", initials: "CO", trip: "Morocco", quote: "It felt like having a trusted friend planning the trip instead of just a travel agent." },
  abimbola: { name: "Abimbola L.", initials: "AL", trip: "Umrah with her dad", quote: "Even as first-timers, we had a wonderful experience from start to finish." },
  hassan: { name: "Hassan S.", initials: "HS", trip: "Group Umrah", quote: "What I appreciated most was the personal touch." },
  fatima: { name: "Fatima K.", initials: "FK", trip: "Girls' trip, Morocco", quote: "Everything was so well organised, from the itinerary to the accommodation." },
  suleiman: { name: "Suleiman", initials: "S", trip: "Morocco", quote: "Communication was also constant to make sure we had the best experience." },
};
export const googleRating = { score: "4.9", count: 50, checked: "21 Oct 2026" };

export const contacts = {
  ukWhatsApp: ["+44 7440 618746", "+44 7988 784397"],
  nigeria: ["+234 802 235 9681", "+234 817 949 4378"],
  email: "admin@safarlytravels.com",
  instagram: "@safarly_travels",
};

export const faq: { topic: string; items: [string, string][] }[] = [
  { topic: "Booking", items: [
    ["Do I need my passport to book?", "No. A provisional booking only needs a few details. We ask for passports later, in a secure registration step."],
    ["Is my booking confirmed straight away?", "No. You get a provisional reference first. Our team checks places and price, then confirms with you before you pay."],
    ["Can I book for my family or a group?", "Yes. Add everyone on the booking form. For more than 20 travellers, WhatsApp us."]] },
  { topic: "Payments", items: [
    ["When do I pay?", "Only after our team confirms your places. You pay a deposit first, then the balance before departure."],
    ["Can I pay in naira?", "Prices can be shown in pounds or naira. We confirm the payment method and currency with you."],
    ["What if I need to cancel?", "Our cancellation policy explains what happens. Read it before you pay, and ask us if anything is unclear."]] },
  { topic: "Umrah", items: [
    ["Is Umrah with Safarly right for first-timers?", "Yes. Your ustaz explains each step before you do it, and the team stays with the group."],
    ["Are the hotels close to the mosques?", "We choose hotels a short walk from the mosques. The hotel name is confirmed with your booking."],
    ["What food is provided?", "Nigerian meal options are part of our Umrah trips, so you can eat food that feels like home."]] },
  { topic: "Holidays", items: [
    ["Who are Girls' and Guys' Trips for?", "Adults who want to travel with a small, friendly group. You can come alone or with friends."],
    ["Can you plan a private holiday?", "Yes. Use Request a Trip, tell us your dates and who's travelling, and we'll send you a plan and quote."]] },
  { topic: "Visas", items: [
    ["Can you guarantee my visa?", "No one can. We guide you through every step, but the decision is made by the authorities."],
    ["Which visas do you help with?", "Mainly Saudi Arabia for Umrah, and guidance for the holidays we plan. Ask us about your trip."]] },
  { topic: "My Booking", items: [
    ["How do I see my booking?", "Go to My Booking, enter your email and booking reference, and we send you a secure sign-in link."],
    ["Can anyone else see my booking?", "No. You only ever see your own booking and travellers."]] },
];
