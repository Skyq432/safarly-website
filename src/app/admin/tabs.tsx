/* Status filter tabs for the admin lists */
export default function Tabs({ base, options, current }: { base: string; options: readonly string[]; current?: string }) {
  const all = [["", "All"], ...options.map((o) => [o, o])];
  return (
    <div className="mb-5 flex flex-wrap gap-2" role="navigation" aria-label="Filter by status">
      {all.map(([v, label]) => (
        <a key={v} href={v ? `${base}?status=${v}` : base} aria-current={(current ?? "") === v ? "page" : undefined}
          className={`rounded-full border px-3.5 py-1.5 text-sm capitalize ${(current ?? "") === v ? "border-[#152f40] bg-[#152f40] text-white" : "border-[#cfd8de] bg-white hover:border-[#152f40]"}`}>
          {label}
        </a>
      ))}
    </div>
  );
}
