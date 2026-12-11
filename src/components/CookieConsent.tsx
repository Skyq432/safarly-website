"use client";
import { useEffect, useState } from "react";

/*
  Cookie and analytics consent (brief: analytics only after consent, never personal data).
  Nothing optional runs until the visitor chooses. The choice is stored on this device only.
  When an analytics tool is approved, load it inside loadAnalytics() and nowhere else.
*/
type Choice = { analytics: boolean; at: string };
const KEY = "safarly-consent-v1";

function loadAnalytics() {
  // Placeholder: the analytics tool is still to be chosen (see the brief's open questions).
  // It must be loaded here only, after consent, and configured to record no personal details.
  document.documentElement.dataset.analytics = "on";
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/admin")) return; // staff screens: no banner, no analytics
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) {
        const c: Choice = JSON.parse(saved);
        if (c.analytics) loadAnalytics();
      } else setOpen(true);
    } catch { setOpen(true); }
    const reopen = () => { setDetails(true); setOpen(true); };
    window.addEventListener("safarly:cookies", reopen);
    return () => window.removeEventListener("safarly:cookies", reopen);
  }, []);

  const save = (a: boolean) => {
    const c: Choice = { analytics: a, at: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
    if (a) loadAnalytics();
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consentH">
      <div className="consent-in">
        <div>
          <b id="consentH">Your privacy, your choice</b>
          <p>We use essential cookies to make this site work. With your OK we'd also like to count visits, so we can improve the site. We never record personal details in analytics. <a href="/privacy">Privacy notice</a></p>
          {details && (
            <div className="consent-opts">
              <label><input type="checkbox" checked disabled /> <span><b>Essential</b> Needed for the site and your bookings. Always on.</span></label>
              <label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> <span><b>Analytics</b> Anonymous visit counts. Off unless you turn it on.</span></label>
            </div>
          )}
        </div>
        <div className="consent-btns">
          {details ? (
            <button className="c-primary" onClick={() => save(analytics)}>Save my choice</button>
          ) : (
            <>
              <button className="c-ghost" onClick={() => save(false)}>Essential only</button>
              <button className="c-ghost" onClick={() => setDetails(true)}>Choose</button>
              <button className="c-primary" onClick={() => save(true)}>Accept analytics</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
