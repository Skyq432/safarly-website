import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/session";
import { Shell, DbProblem } from "../../ui";
import TripForm from "../TripForm";
import { mediaImages } from "../images";
import { safe, getTrip } from "../../data";
import { deleteTrip } from "../../actions";

export default async function EditTrip({ params }: PageProps<"/admin/trips/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  const r = await safe(() => getTrip(id));
  if (!r.error && !r.data) notFound();
  const t = r.data;
  return (
    <Shell staff={staff} active="/admin/trips" title={t?.name ?? "Trip"}
      action={<div className="flex items-center gap-4 text-sm">{t?.published && !t.on_request && <a href={`/trips/${t.slug}`} target="_blank" className="underline underline-offset-4">View on website ↗</a>}<a href="/admin/trips" className="text-[#5f707c] hover:text-[#0b1c28]">← All trips</a></div>}>
      {r.error || !t ? <DbProblem message={r.error ?? ""} /> : (
        <>
          <TripForm trip={t} images={await mediaImages()} />
          <details className="mt-10 max-w-xl rounded-2xl border border-[#f0d4cf] bg-white p-5 text-sm">
            <summary className="cursor-pointer font-semibold text-[#9a3b30]">Delete this trip</summary>
            <p className="mt-3 text-[#5f707c]">To take a trip off the website, untick “Show this trip on the website” instead. Delete only if it was added by mistake: it can&apos;t be undone. Bookings already made keep their trip name.</p>
            <form action={deleteTrip} className="mt-4 flex flex-wrap items-end gap-3">
              <input type="hidden" name="id" value={t.id} />
              <label className="block font-medium">Type DELETE to confirm
                <input name="confirm" autoComplete="off" className="mt-1.5 block rounded-lg border border-[#cfd8de] px-3 py-2" /></label>
              <button className="rounded-full border border-[#9a3b30] px-4 py-2 font-semibold text-[#9a3b30] hover:bg-[#f8e6e4]">Delete trip</button>
            </form>
          </details>
        </>
      )}
    </Shell>
  );
}
