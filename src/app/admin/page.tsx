import { requireStaff } from "@/lib/session";
import { Shell, Card, Badge, Empty, DbProblem, when } from "./ui";
import { safe, count, listRequests, listBookings, listMessages } from "./data";

export default async function AdminHome() {
  const staff = await requireStaff();
  const r = await safe(async () => {
    const [newReq, newBook, newMsg, liveTrips, reqs, books, msgs] = await Promise.all([
      count("trip_requests", "&status=eq.new"), count("bookings", "&status=eq.provisional"), count("contact_messages", "&status=eq.new"),
      count("trips", "&published=eq.true"), listRequests(), listBookings(), listMessages(),
    ]);
    return { newReq, newBook, newMsg, liveTrips, reqs: reqs.slice(0, 5), books: books.slice(0, 5), msgs: msgs.slice(0, 5) };
  });
  return (
    <Shell staff={staff} active="/admin" title={`Hello${staff.name ? `, ${staff.name.split(" ")[0]}` : ""}`}>
      {r.error || !r.data ? <DbProblem message={r.error ?? ""} /> : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              ["/admin/requests?status=new", r.data.newReq, "New trip requests"],
              ["/admin/bookings?status=provisional", r.data.newBook, "Bookings to confirm"],
              ["/admin/messages?status=new", r.data.newMsg, "New messages"],
              ["/admin/trips", r.data.liveTrips, "Trips on the website"],
            ].map(([href, n, label]) => (
              <a key={String(href)} href={String(href)} className="rounded-2xl border border-[#e3e8ec] bg-white p-5 transition hover:border-[#dea253] hover:shadow-md">
                <b className="block text-3xl font-semibold">{n}</b><span className="mt-1 block text-sm text-[#5f707c]">{label}</span>
              </a>
            ))}
          </div>
          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            <Card>
              <h2 className="mb-3 font-semibold">Latest trip requests</h2>
              {r.data.reqs.length ? <ul className="divide-y divide-[#eef1f3]">{r.data.reqs.map((x) => (
                <li key={x.id}><a href={`/admin/requests/${x.id}`} className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-[#8f5d24]">
                  <span className="min-w-0"><b className="block truncate font-medium">{x.name}</b><span className="text-xs text-[#5f707c]">{x.destinations.join(", ")} · {when(x.created_at)}</span></span><Badge value={x.status} /></a></li>
              ))}</ul> : <p className="text-sm text-[#5f707c]">None yet.</p>}
            </Card>
            <Card>
              <h2 className="mb-3 font-semibold">Latest bookings</h2>
              {r.data.books.length ? <ul className="divide-y divide-[#eef1f3]">{r.data.books.map((x) => (
                <li key={x.id}><a href={`/admin/bookings/${x.id}`} className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-[#8f5d24]">
                  <span className="min-w-0"><b className="block truncate font-medium">{x.lead_name}</b><span className="text-xs text-[#5f707c]">{x.trip_name} · {x.adults + x.children + x.infants} travellers</span></span><Badge value={x.status} /></a></li>
              ))}</ul> : <p className="text-sm text-[#5f707c]">None yet.</p>}
            </Card>
            <Card>
              <h2 className="mb-3 font-semibold">Latest messages</h2>
              {r.data.msgs.length ? <ul className="divide-y divide-[#eef1f3]">{r.data.msgs.map((x) => (
                <li key={x.id}><a href={`/admin/messages#m-${x.id}`} className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-[#8f5d24]">
                  <span className="min-w-0"><b className="block truncate font-medium">{x.name}</b><span className="block truncate text-xs text-[#5f707c]">{x.message}</span></span><Badge value={x.status} /></a></li>
              ))}</ul> : <p className="text-sm text-[#5f707c]">None yet.</p>}
            </Card>
          </div>
          {!r.data.reqs.length && !r.data.books.length && !r.data.msgs.length && <div className="mt-6"><Empty>When someone sends a form on the website, it appears here.</Empty></div>}
        </>
      )}
    </Shell>
  );
}
