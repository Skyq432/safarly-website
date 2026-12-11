/* "Can't find your dates?" banner. */
export default function RequestBanner() {
  return (
<section className="lp" id="request" aria-labelledby="reqH">
  <div className="reqb">
    <div className="txt"><div className="mono">Request a trip</div><h2 id="reqH">Can't find your <span>dates?</span></h2>
      <p>Tell us where, when and who's travelling. We'll plan it around you, for families, groups and first-timers.</p>
      <div className="btns"><a className="cta" href="/request-a-trip">Request a Trip</a><a className="wa" href="https://wa.me/447440618746" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2.2 2.3 4.4 4.6 5l1.3-1.3 2 1-.4 1.6c-3.6.4-8-3.9-8.3-7.4L9.8 8l1 2z" fill="currentColor" stroke="none"/></svg> WhatsApp us</a></div></div>
    <div className="pics"><div className="p1" style={{backgroundImage: "url(/media/mar-desert.jpg)"}}></div><div className="p2" style={{backgroundImage: "url(/media/card_tower_16.jpg)"}}></div></div>
  </div>
</section>
  );
}
