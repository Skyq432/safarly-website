// Trip type and helpers. The live list comes from Supabase (see src/lib/trips.ts);
// `fallbackTrips` is only used if the database can't be reached, so the site never shows an empty catalogue.
export type TripType = "umrah" | "girls" | "guys" | "family";
export type Origin = "LON" | "LAG" | "ABV" | "ANY";
export type TripState = "open" | "few" | "sold" | "postponed";

export interface Trip {
  slug: string;
  type: TripType;
  typeLabel: string;
  name: string;
  where: string;
  from: Origin;
  fromLabel: string;
  month: string; // YYYY-MM, or "any" for tailor-made
  whenLabel: string;
  dates?: string;
  currency: "GBP" | "NGN";
  priceLabel: string; // "On request" until the Hub supplies a price, then e.g. "£2,450"
  onRequest?: boolean;
  state: TripState;
  stateLabel: string;
  placesLeft?: number;
  capacity?: number;
  image: string;
  destCode?: string; // airport code for the homepage globe
  gallery?: string[]; // extra photos (uploaded in the admin area)
}

export const fallbackTrips: Trip[] = [
  { slug: "ramadan-umrah-2027", type: "umrah", typeLabel: "Group Umrah", name: "Ramadan Umrah · last 10 nights", where: "Madinah + Makkah", from: "LON", fromLabel: "London", month: "2027-03", whenLabel: "Mar 2027", dates: "12–22 March 2027 · 10 nights · Madinah 4 + Makkah 6 · departs London Heathrow", currency: "GBP", priceLabel: "On request", state: "few", stateLabel: "6 places left", placesLeft: 6, capacity: 30, image: "/media/card_umbrellas.jpg" },
  { slug: "umrah-february-2027-lagos", type: "umrah", typeLabel: "Group Umrah", name: "Umrah · 10 nights", where: "Makkah + Madinah", from: "LAG", fromLabel: "Lagos", month: "2027-02", whenLabel: "Feb 2027", currency: "NGN", priceLabel: "On request", state: "open", stateLabel: "Booking open", image: "/media/trip-makkah.jpg" },
  { slug: "umrah-may-2027-abuja", type: "umrah", typeLabel: "Group Umrah", name: "Umrah · 7 nights", where: "Makkah + Madinah", from: "ABV", fromLabel: "Abuja", month: "2027-05", whenLabel: "May 2027", currency: "NGN", priceLabel: "On request", state: "open", stateLabel: "Booking open", image: "/media/card_tower_16.jpg" },
  { slug: "personalised-umrah", type: "umrah", typeLabel: "Personalised Umrah", name: "Your dates, your hotel", where: "Makkah + Madinah", from: "ANY", fromLabel: "London or Lagos", month: "any", whenLabel: "Any month", currency: "GBP", priceLabel: "On request", onRequest: true, state: "open", stateLabel: "Tailor-made", image: "/media/card_tawaf.jpg" },
  { slug: "marrakech-girls-trip-april-2027", type: "girls", typeLabel: "Girls' Trip", name: "Marrakech · 5 nights", where: "Riad + desert camp", from: "LON", fromLabel: "London", month: "2027-04", whenLabel: "Apr 2027", currency: "GBP", priceLabel: "On request", state: "few", stateLabel: "4 places left", placesLeft: 4, image: "/media/trip-riad.jpg" },
  { slug: "marrakech-girls-trip-october-2027", type: "girls", typeLabel: "Girls' Trip", name: "Marrakech in autumn · 4 nights", where: "Riad + rooftops", from: "LON", fromLabel: "London", month: "2027-10", whenLabel: "Oct 2027", currency: "GBP", priceLabel: "On request", state: "open", stateLabel: "Booking open", image: "/media/mar-tea.jpg" },
  { slug: "albania-guys-trip-2027", type: "guys", typeLabel: "Guys' Trip", name: "Albania · 6 nights", where: "Tirana + the coast", from: "LON", fromLabel: "London", month: "2027-06", whenLabel: "Jun 2027", currency: "GBP", priceLabel: "On request", state: "sold", stateLabel: "Sold out", image: "/media/trip-albania.jpg" },
  { slug: "doha-family-holiday-2027", type: "family", typeLabel: "Family holiday", name: "Doha · 5 nights", where: "City + desert", from: "LAG", fromLabel: "Lagos", month: "2027-08", whenLabel: "Aug 2027", currency: "NGN", priceLabel: "On request", state: "open", stateLabel: "Booking open", image: "/media/trip-doha.jpg" },
];

export const hasPrice = (t: Trip) => !t.onRequest && t.priceLabel !== "On request";
export const tripBySlug = (list: Trip[], slug: string) => list.find((t) => t.slug === slug);
export const tripHref = (t: Trip) => (t.onRequest ? "/request-a-trip" : `/trips/${t.slug}`);

// Umrah page: the next two group dates (soonest first) plus the tailor-made card, so the grid is always one tidy row.
const bookableUmrah = (t: Trip) => t.type === "umrah" && !t.onRequest && t.state !== "sold";
const byMonth = (a: Trip, b: Trip) => a.month.localeCompare(b.month);
export const umrahPicks = (list: Trip[]) => [
  ...list.filter(bookableUmrah).sort(byMonth).slice(0, 2),
  ...list.filter((t) => t.type === "umrah" && t.onRequest),
];
export const umrahMore = (list: Trip[]) => Math.max(0, list.filter(bookableUmrah).length - 2);
// Holidays page and homepage: one trip of each holiday type, soonest first.
const firstOfEachType = (list: Trip[]) => {
  const seen = new Set<string>();
  return list.filter((t) => t.type !== "umrah").sort(byMonth).filter((t) => (seen.has(t.type) ? false : (seen.add(t.type), true)));
};
export const holidayPicks = (list: Trip[]) => firstOfEachType(list).slice(0, 3);
export const holidayMore = (list: Trip[]) => Math.max(0, list.filter((t) => t.type !== "umrah").length - holidayPicks(list).length);
export const homePicks = (list: Trip[]) => [...umrahPicks(list), ...firstOfEachType(list)].slice(0, 6);

const money = (n: number, c: "GBP" | "NGN") => (c === "NGN" ? "₦" : "£") + n.toLocaleString("en-GB", { maximumFractionDigits: 0 });
/** A database row (snake_case) → the Trip shape the pages use */
export type TripRow = {
  slug: string; type: TripType; type_label: string; name: string; where_text: string; origin: Origin; origin_label: string;
  month: string; when_label: string; dates: string | null; currency: "GBP" | "NGN"; price: number | string | null; on_request: boolean;
  state: TripState; state_label: string; places_left: number | null; capacity: number | null; image: string; dest_code: string | null;
  gallery?: string[] | null; // missing until the gallery column is added
};
export const fromRow = (r: TripRow): Trip => ({
  slug: r.slug, type: r.type, typeLabel: r.type_label, name: r.name, where: r.where_text, from: r.origin, fromLabel: r.origin_label,
  month: r.month, whenLabel: r.when_label, dates: r.dates ?? undefined, currency: r.currency,
  priceLabel: r.on_request || r.price === null ? "On request" : money(Number(r.price), r.currency),
  onRequest: r.on_request || undefined, state: r.state, stateLabel: r.state_label,
  placesLeft: r.places_left ?? undefined, capacity: r.capacity ?? undefined, image: r.image, destCode: r.dest_code ?? undefined, gallery: r.gallery ?? [],
});

/** Homepage globe: up to 5 upcoming trips that have a destination airport code */
export const globeTrips = (list: Trip[]) => list.filter((t) => t.destCode && !t.onRequest && t.from !== "ANY").slice(0, 5)
  .map((t) => ({ code: t.destCode, from: t.from, fromLabel: t.fromLabel, type: t.typeLabel, name: t.name, where: `${t.where} · ${t.whenLabel}`, price: hasPrice(t) ? t.priceLabel : "" }));

const DEFAULT_EXTRAS: Record<string, [string, string][]> = {
  umrah: [["/media/trip-makkah.jpg", "Makkah"], ["/media/card_tawaf.jpg", "Tawaf"], ["/media/madinah-poster.jpg", "Your group"]],
  RAK: [["/media/mar-souk.jpg", "The souks"], ["/media/mar-desert.jpg", "Desert camp"], ["/media/mar-tea.jpg", "Mint tea"], ["/media/mar-riad.jpg", "Your riad"]],
};
/** Photos for the trip page: the main photo first, then uploaded ones; site photos only when nothing was uploaded */
export const tripPhotos = (t: Trip): { src: string; label?: string }[] => {
  const main = { src: t.image, label: t.where };
  if (t.gallery?.length) return [main, ...t.gallery.filter((g) => g !== t.image).map((src) => ({ src }))];
  const extras = (t.type === "umrah" ? DEFAULT_EXTRAS.umrah : t.destCode ? DEFAULT_EXTRAS[t.destCode] ?? [] : []).filter(([src]) => src !== t.image);
  return [main, ...extras.slice(0, 3).map(([src, label]) => ({ src, label }))];
};
