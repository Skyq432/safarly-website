import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/session";
import { Shell, Card, Badge, Field, StatusForm, DbProblem, when } from "../../ui";
import { safe, getBooking, STATUS } from "../../data";
import { updateItem } from "../../actions";

const KIND: Record<string, string> = { ad: "Adult", ch: "Child", in: "Infant" };

export default async function BookingDetail({ params }: PageProps<"/admin/bookings/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  const r = await safe(() => getBooking(id));
  if (!r.error && !r.data) notFound();
  const x = r.data;
  return (
    <Shell staff={staff} active="/admin/bookings" title={x ? `${x.lead_name} · ${x.ref}` : "Booking"} action={<a href="/admin/bookings" className="text-sm text-[#5f707c] hover:text-[#0b1c28]">← All bookings</a>}>
      {r.error || !x ? <DbProblem message={r.error ?? ""} /> : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Card>
              <div className="mb-2 flex items-center justify-between"><h2 className="font-semibold">{x.trip_name}</h2><Badge value={x.status} /></div>
              <dl>
                <Field label="Trip page"><a className="underline" href={`/trips/${x.trip_slug}`} target="_blank">/trips/{x.trip_slug} ↗</a></Field>
                <Field label="Received">{when(x.created_at)}</Field>
                <Field label="Type">{x.waitlist ? "Waiting list" : "Provisional booking"}</Field>
                <Field label="Email"><a className="underline" href={`mailto:${x.email}?subject=${encodeURIComponent(`Your Safarly booking ${x.ref}`)}`}>{x.email}</a></Field>
                <Field label="Phone"><>{x.phone} · <a className="underline" href={`https://wa.me/${x.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp</a></></Field>
                <Field label="Lives in">{x.country}</Field>
                <Field label="Updates by email">{x.marketing_ok ? "Yes" : "No"}</Field>
                <Field label="Notes"><span className="whitespace-pre-wrap">{x.notes}</span></Field>
              </dl>
            </Card>
            <Card>
              <h2 className="mb-3 font-semibold">Travellers ({x.travellers.length})</h2>
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-[#5f707c]"><tr><th className="py-2">#</th><th className="py-2">Name</th><th className="py-2">Age group</th><th className="py-2">Meals</th></tr></thead>
                <tbody className="divide-y divide-[#eef1f3]">
                  {x.travellers.map((t, i) => (
                    <tr key={i}><td className="py-2.5 text-[#5f707c]">{i + 1}</td><td className="py-2.5 font-medium">{t.first} {t.last}</td><td className="py-2.5">{KIND[t.kind] ?? t.kind}</td><td className="py-2.5">{t.meal}</td></tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
          <Card className="h-fit lg:sticky lg:top-6">
            <h2 className="mb-4 font-semibold">Follow-up</h2>
            <StatusForm table="bookings" id={x.id} status={x.status} options={STATUS.bookings} notes={x.staff_notes} back={`/admin/bookings/${x.id}`} action={updateItem} />
            <p className="mt-4 text-xs text-[#5f707c]">Setting a booking to “confirmed” does not take payment or email the guest. Contact them first.</p>
          </Card>
        </div>
      )}
    </Shell>
  );
}
