import { logout } from "./actions";
import type { Staff } from "@/lib/session";

/* Shared admin building blocks (server components). */
const NAV = [
  ["/admin", "Overview"],
  ["/admin/requests", "Trip requests"],
  ["/admin/bookings", "Bookings"],
  ["/admin/messages", "Messages"],
  ["/admin/trips", "Trips"],
] as const;

export function Shell({ staff, active, title, action, children }: { staff: Staff; active: string; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="bg-[#152f40] text-white md:sticky md:top-0 md:h-screen md:w-60 md:flex-none">
        <div className="flex items-center justify-between gap-3 px-5 py-4 md:block md:py-6">
          <a href="/admin" className="flex items-center gap-2">
            <img src="/logo_safarly_white.png" alt="Safarly Travels" className="h-8 w-auto" />
          </a>
          <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[#f0c884] md:mt-3 md:inline-block">Admin</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0" aria-label="Admin">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} aria-current={active === href ? "page" : undefined}
              className={`whitespace-nowrap rounded-lg px-3 py-2.5 text-sm transition ${active === href ? "bg-[#dea253] font-semibold text-[#0b1c28]" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden px-5 pt-8 text-xs text-white/60 md:block">
          <p className="truncate" title={staff.email}>{staff.name ?? staff.email}</p>
          <form action={logout} className="mt-2"><button className="underline underline-offset-4 hover:text-white">Sign out</button></form>
          <a href="/" className="mt-6 block hover:text-white" target="_blank">View website ↗</a>
        </div>
      </aside>
      <main id="content" className="min-w-0 flex-1 px-5 py-8 md:px-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
          {action}
        </div>
        {children}
        <form action={logout} className="mt-10 md:hidden"><button className="text-sm text-[#5f707c] underline">Sign out</button></form>
      </main>
    </div>
  );
}

const TONE: Record<string, string> = {
  new: "bg-[#fbf1df] text-[#73552a]", provisional: "bg-[#fbf1df] text-[#73552a]",
  contacted: "bg-[#e7f0f7] text-[#1d3c52]", quoted: "bg-[#e7f0f7] text-[#1d3c52]", replied: "bg-[#e7f0f7] text-[#1d3c52]", waitlist: "bg-[#efe9f7] text-[#4b3a6b]",
  booked: "bg-[#e3f3ea] text-[#23704a]", confirmed: "bg-[#e3f3ea] text-[#23704a]",
  closed: "bg-[#eceff2] text-[#566672]", cancelled: "bg-[#f8e6e4] text-[#9a3b30]",
  open: "bg-[#e3f3ea] text-[#23704a]", few: "bg-[#fbf1df] text-[#73552a]", sold: "bg-[#f8e6e4] text-[#9a3b30]", postponed: "bg-[#eceff2] text-[#566672]",
};
export function Badge({ value, label }: { value: string; label?: string }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${TONE[value] ?? "bg-[#eceff2] text-[#566672]"}`}>{label ?? value}</span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#e3e8ec] bg-white p-5 shadow-[0_1px_2px_rgba(11,28,40,.04)] ${className}`}>{children}</section>;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-[#cfd8de] bg-white px-6 py-10 text-center text-sm text-[#5f707c]">{children}</p>;
}

export function DbProblem({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-2xl border border-[#e2c38f] bg-[#fbf1df] p-5 text-sm text-[#73552a]">
      <b className="block text-[#0b1c28]">The database isn&apos;t answering</b>
      <p className="mt-1">If this is the first run, the database setup still needs to be done (supabase/schema.sql). Details: {message}</p>
    </div>
  );
}

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });

/** Status picker + staff notes, saved together */
export function StatusForm({ table, id, status, options, notes, back, action }: {
  table: string; id: string; status: string; options: readonly string[]; notes: string | null; back: string; action: (fd: FormData) => Promise<void>;
}) {
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={back} />
      <label className="block text-sm font-medium">Status
        <select name="status" defaultValue={status} className="mt-1.5 block w-full rounded-lg border border-[#cfd8de] bg-white px-3 py-2.5 capitalize">
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium">Team notes <span className="font-normal text-[#5f707c]">(only staff see these)</span>
        <textarea name="staff_notes" defaultValue={notes ?? ""} rows={5} className="mt-1.5 block w-full rounded-lg border border-[#cfd8de] px-3 py-2.5" />
      </label>
      <button className="rounded-full bg-[#152f40] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b1c28]">Save</button>
    </form>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 border-b border-[#eef1f3] py-2.5 text-sm last:border-0">
      <dt className="text-[#5f707c]">{label}</dt><dd className="min-w-0 break-words">{children || <span className="text-[#9aa7b0]">—</span>}</dd>
    </div>
  );
}
