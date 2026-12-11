import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/session";
import { Shell, Card, Badge, Field, StatusForm, DbProblem, when } from "../../ui";
import { safe, getRequest, STATUS } from "../../data";
import { updateItem } from "../../actions";

const wa = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

export default async function RequestDetail({ params }: PageProps<"/admin/requests/[id]">) {
  const staff = await requireStaff();
  const { id } = await params;
  const r = await safe(() => getRequest(id));
  if (!r.error && !r.data) notFound();
  const x = r.data;
  return (
    <Shell staff={staff} active="/admin/requests" title={x ? x.name : "Trip request"} action={<a href="/admin/requests" className="text-sm text-[#5f707c] hover:text-[#0b1c28]">← All requests</a>}>
      {r.error || !x ? <DbProblem message={r.error ?? ""} /> : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Card>
              <div className="mb-2 flex items-center justify-between"><h2 className="font-semibold">Contact</h2><Badge value={x.status} /></div>
              <dl>
                <Field label="Reference">{x.ref}</Field>
                <Field label="Received">{when(x.created_at)}</Field>
                <Field label="Email"><a className="underline" href={`mailto:${x.email}?subject=${encodeURIComponent(`Your Safarly trip request ${x.ref}`)}`}>{x.email}</a></Field>
                <Field label="Phone">{x.phone && <>{x.phone} · <a className="underline" href={wa(x.phone)} target="_blank" rel="noopener">WhatsApp</a></>}</Field>
                <Field label="Prefers">{x.contact_pref}</Field>
              </dl>
            </Card>
            <Card>
              <h2 className="mb-2 font-semibold">The trip they want</h2>
              <dl>
                <Field label="Kind of trip"><span className="capitalize">{x.trip_type}</span></Field>
                <Field label="Where">{x.destinations.join(", ")}</Field>
                <Field label="When">{x.when_text}{x.flexibility && ` (${x.flexibility})`}</Field>
                <Field label="From">{x.departing}</Field>
                <Field label="Hotel">{x.hotel_level}</Field>
                <Field label="Travellers">{`${x.adults} adults, ${x.children} children, ${x.infants} infants`}</Field>
                <Field label="Budget">{x.budget && `${x.budget} ${x.currency ?? ""} per person`}</Field>
                <Field label="Notes"><span className="whitespace-pre-wrap">{x.notes}</span></Field>
              </dl>
            </Card>
          </div>
          <Card className="h-fit lg:sticky lg:top-6">
            <h2 className="mb-4 font-semibold">Follow-up</h2>
            <StatusForm table="trip_requests" id={x.id} status={x.status} options={STATUS.trip_requests} notes={x.staff_notes} back={`/admin/requests/${x.id}`} action={updateItem} />
          </Card>
        </div>
      )}
    </Shell>
  );
}
