"use client";
import { useActionState, useState } from "react";
import { saveTrip, type FormState } from "../actions";
import type { AdminTrip } from "../data";
import PhotoManager from "./PhotoManager";

const input = "mt-1.5 block w-full rounded-lg border border-[#cfd8de] bg-white px-3 py-2.5 text-sm";
const label = "block text-sm font-medium";
const hint = "font-normal text-[#5f707c]";

export default function TripForm({ trip, images }: { trip?: AdminTrip; images: string[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveTrip, undefined);
  const [onRequest, setOnRequest] = useState(trip?.on_request ?? false);
  const [tripState, setTripState] = useState(trip?.state ?? "open");
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_340px]">
      {trip && <input type="hidden" name="id" value={trip.id} />}
      <div className="space-y-6">
        <section className="rounded-2xl border border-[#e3e8ec] bg-white p-5">
          <h2 className="mb-4 font-semibold">The trip</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>Name <span className={hint}>e.g. Ramadan Umrah · last 10 nights</span>
              <input name="name" required defaultValue={trip?.name} className={input} /></label>
            <label className={label}>Type
              <select name="type" defaultValue={trip?.type ?? "umrah"} className={input}>
                <option value="umrah">Umrah</option><option value="girls">Girls&apos; Trip</option><option value="guys">Guys&apos; Trip</option><option value="family">Family holiday</option>
              </select></label>
            <label className={label}>Places visited <span className={hint}>e.g. Madinah + Makkah</span>
              <input name="where_text" defaultValue={trip?.where_text} className={input} /></label>
            <label className={label}>Departs from
              <select name="origin" defaultValue={trip?.origin ?? "LON"} className={input}>
                <option value="LON">London</option><option value="LAG">Lagos</option><option value="ABV">Abuja</option><option value="ANY">London or Lagos</option>
              </select></label>
            <label className={label}>Destination airport <span className={hint}>for the homepage globe</span>
              <select name="dest_code" defaultValue={trip?.dest_code ?? ""} className={input}>
                <option value="">None</option><option value="MED">MED · Madinah</option><option value="JED">JED · Makkah (Jeddah)</option><option value="RAK">RAK · Marrakech</option>
                <option value="TIA">TIA · Tirana</option><option value="DOH">DOH · Doha</option><option value="IST">IST · Istanbul</option>
              </select></label>
            <label className="flex items-center gap-3 text-sm font-medium sm:col-span-2">
              <input type="checkbox" name="on_request" checked={onRequest} onChange={(e) => setOnRequest(e.target.checked)} className="size-5 accent-[#152f40]" />
              Tailor-made (any dates, price on request): the card sends people to Request a Trip
            </label>
            {!onRequest && <>
              <label className={label}>Departure month
                <input name="month" type="month" required defaultValue={trip?.month !== "any" ? trip?.month : ""} className={input} /></label>
              <label className={label}>Exact dates <span className={hint}>optional, shown on the trip page</span>
                <input name="dates" defaultValue={trip?.dates ?? ""} placeholder="12–22 March 2027 · 10 nights" className={input} /></label>
            </>}
          </div>
        </section>

        {!onRequest && (
          <section className="rounded-2xl border border-[#e3e8ec] bg-white p-5">
            <h2 className="mb-4 font-semibold">Price and places</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={label}>Price from, per person <span className={hint}>leave empty to show “On request”</span>
                <input name="price" inputMode="numeric" defaultValue={trip?.price ?? ""} placeholder="e.g. 2450" className={input} /></label>
              <label className={label}>Currency
                <select name="currency" defaultValue={trip?.currency ?? "GBP"} className={input}><option value="GBP">£ GBP</option><option value="NGN">₦ NGN</option></select></label>
              <label className={label}>Booking status
                <select name="state" value={tripState} onChange={(e) => setTripState(e.target.value)} className={input}>
                  <option value="open">Booking open</option><option value="few">Few places left</option><option value="sold">Sold out (waiting list)</option><option value="postponed">Postponed (no booking)</option>
                </select></label>
              <div className="grid grid-cols-2 gap-3">
                <label className={label}>Places left<input name="places_left" inputMode="numeric" defaultValue={trip?.places_left ?? ""} className={input} /></label>
                <label className={label}>Group size<input name="capacity" inputMode="numeric" defaultValue={trip?.capacity ?? ""} className={input} /></label>
              </div>
            </div>
            {tripState === "few" && <p className="mt-3 text-xs text-[#5f707c]">The card will say “N places left” using the number above.</p>}
          </section>
        )}
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-[#e3e8ec] bg-white p-5">
          <h2 className="mb-4 font-semibold">Photos</h2>
          <PhotoManager initial={[...(trip ? [trip.image] : []), ...(trip?.gallery ?? [])].filter(Boolean)} library={images} />
        </section>
        <section className="rounded-2xl border border-[#e3e8ec] bg-white p-5">
          <h2 className="mb-4 font-semibold">On the website</h2>
          <label className="flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="published" defaultChecked={trip?.published ?? true} className="size-5 accent-[#152f40]" /> Show this trip on the website
          </label>
          <label className={`${label} mt-4`}>Web address <span className={hint}>made from the name if empty</span>
            <div className="mt-1.5 flex items-center rounded-lg border border-[#cfd8de] bg-[#f7f9fa] text-sm"><span className="pl-3 text-[#5f707c]">/trips/</span>
              <input name="slug" defaultValue={trip?.slug} className="w-full rounded-r-lg bg-white px-2 py-2.5" /></div></label>
          <label className={`${label} mt-4`}>Order <span className={hint}>smaller numbers show first</span>
            <input name="sort" inputMode="numeric" defaultValue={trip?.sort ?? 100} className={input} /></label>
          {state?.error && <p role="alert" className="mt-4 rounded-lg bg-[#f8e6e4] px-3 py-2.5 text-sm text-[#9a3b30]">{state.error}</p>}
          {state?.saved && <p role="status" className="mt-4 rounded-lg bg-[#e3f3ea] px-3 py-2.5 text-sm text-[#23704a]">Saved. The website shows the change now.</p>}
          <button disabled={pending} className="mt-5 w-full rounded-full bg-[#152f40] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b1c28] disabled:opacity-60">
            {pending ? "Saving…" : trip ? "Save changes" : "Add trip"}
          </button>
        </section>
      </div>
    </form>
  );
}
