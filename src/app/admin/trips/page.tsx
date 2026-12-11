import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { Shell, Badge, Empty, DbProblem } from "../ui";
import { safe, listTrips } from "../data";

export const metadata: Metadata = { title: "Trips" };

const money = (p: string | number | null, c: string) => (p === null || p === "" ? "On request" : `${c === "NGN" ? "₦" : "£"}${Number(p).toLocaleString("en-GB")}`);

export default async function Trips() {
  const staff = await requireStaff();
  const r = await safe(() => listTrips());
  return (
    <Shell staff={staff} active="/admin/trips" title="Trips"
      action={<a href="/admin/trips/new" className="rounded-full bg-[#dea253] px-5 py-2.5 text-sm font-semibold text-[#0b1c28] hover:bg-[#f0c884]">+ Add a trip</a>}>
      {r.error ? <DbProblem message={r.error} /> : !r.data?.length ? <Empty>No trips yet. Add the first one.</Empty> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {r.data.map((t) => (
            <a key={t.id} href={`/admin/trips/${t.id}`} className={`group overflow-hidden rounded-2xl border bg-white transition hover:border-[#dea253] hover:shadow-md ${t.published ? "border-[#e3e8ec]" : "border-dashed border-[#cfd8de] opacity-70"}`}>
              <div className="aspect-[16/9] bg-cover bg-center" style={{ backgroundImage: `url(${t.image})` }} />
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#eef2f5] px-2.5 py-0.5 font-semibold">{t.type_label}</span>
                  {t.on_request ? <Badge value="open" label="Tailor-made" /> : <Badge value={t.state} label={t.state_label} />}
                  {!t.published && <Badge value="closed" label="Hidden" />}
                </div>
                <h2 className="mt-2 font-semibold group-hover:text-[#8f5d24]">{t.name}</h2>
                <p className="text-sm text-[#5f707c]">{t.where_text} · from {t.origin_label} · {t.when_label}</p>
                <p className="mt-2 text-sm font-semibold">{t.on_request ? "On request" : money(t.price, t.currency)}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </Shell>
  );
}
