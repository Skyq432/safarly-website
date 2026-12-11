import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { Shell, Badge, Empty, DbProblem, when } from "../ui";
import Tabs from "../tabs";
import { safe, listRequests, STATUS } from "../data";

export const metadata: Metadata = { title: "Trip requests" };

export default async function Requests({ searchParams }: PageProps<"/admin/requests">) {
  const staff = await requireStaff();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (STATUS.trip_requests as readonly string[]).includes(sp.status) ? sp.status : undefined;
  const r = await safe(() => listRequests(status));
  return (
    <Shell staff={staff} active="/admin/requests" title="Trip requests">
      <Tabs base="/admin/requests" options={STATUS.trip_requests} current={status} />
      {r.error ? <DbProblem message={r.error} /> : !r.data?.length ? <Empty>No trip requests{status ? ` marked “${status}”` : " yet"}.</Empty> : (
        <div className="overflow-x-auto rounded-2xl border border-[#e3e8ec] bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#f7f9fa] text-xs uppercase tracking-wide text-[#5f707c]">
              <tr><th className="px-4 py-3">Received</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">Trip</th><th className="px-4 py-3">When</th><th className="px-4 py-3">People</th><th className="px-4 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-[#eef1f3]">
              {r.data.map((x) => (
                <tr key={x.id} className="hover:bg-[#fbf8f3]">
                  <td className="whitespace-nowrap px-4 py-3 text-[#5f707c]">{when(x.created_at)}</td>
                  <td className="px-4 py-3"><a className="font-medium underline decoration-[#dea253] underline-offset-4" href={`/admin/requests/${x.id}`}>{x.name}</a><span className="block text-xs text-[#5f707c]">{x.ref}</span></td>
                  <td className="px-4 py-3">{x.destinations.join(", ")}<span className="block text-xs capitalize text-[#5f707c]">{x.trip_type}</span></td>
                  <td className="px-4 py-3">{x.when_text}</td>
                  <td className="px-4 py-3">{x.adults + x.children + x.infants}</td>
                  <td className="px-4 py-3"><Badge value={x.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Shell>
  );
}
