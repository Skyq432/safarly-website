import type { Trip } from "@/data/trips";
import { tripHref, hasPrice } from "@/data/trips";

/* One trip card, built from trip data (Hub data in Phase D). data-* attributes drive the filters. */
export default function TripCard({ t, reveal }: { t: Trip; reveal?: number }) {
  const sold = t.state === "sold";
  const cls = ["tcard", reveal !== undefined ? "rv" : "", sold ? "sold" : ""].filter(Boolean).join(" ");
  const style = { "--d": `${((reveal ?? 0) % 3) * 90}ms` } as React.CSSProperties;
  return (
    <a className={cls} href={tripHref(t)} style={reveal !== undefined ? style : undefined}
      data-f={t.type} data-type={t.type} data-from={t.from} data-month={t.month === "any" ? "9999" : t.month}>
      <div className="im" style={{ backgroundImage: `url(${t.image})` }}>
        <span className="type">{t.typeLabel}</span>
        <span className={`st ${t.state}`}>{t.stateLabel}</span>
      </div>
      <div className="in">
        <h3>{t.name}</h3>
        <div className="meta"><span>{t.where}</span><span>From {t.fromLabel}</span><span>{t.whenLabel}</span></div>
        <div className="row">
          {!hasPrice(t)
            ? <div className="tp"><small>price</small><b className="onreq">On request</b></div>
            : <div className="tp"><small>from, per person</small><b>{t.priceLabel}</b></div>}
          {sold
            ? <span className="tbtn ghost">Join waiting list</span>
            : <span className="tbtn">{t.onRequest ? "Request →" : "View trip →"}</span>}
        </div>
      </div>
    </a>
  );
}
