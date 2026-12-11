/* Site navigation. */
export default function NavHome() {
  return (
<nav className="top" id="nav">
  <a href="#top" aria-label="Safarly Travels home"><img className="logo white" src="/logo_safarly_white.png" alt="Safarly Travels" /><img className="logo dark" src="/logo_safarly.png" alt="" /></a>
  <div className="links">
    <div className="dd" tabIndex={0}><a href="/umrah">Umrah ▾</a><div className="menu"><a href="/umrah#ways">Group Umrah<small>Join a guided group</small></a><a href="/umrah#ways">Personalised Umrah<small>Your dates, your hotel</small></a><a href="/umrah#utrips">All Umrah trips</a></div></div>
    <div className="dd" tabIndex={0}><a href="/holidays">Holidays ▾</a><div className="menu"><a href="/holidays#ways">Girls' Trips</a><a href="/holidays#ways">Guys' Trips</a><a href="/holidays#ways">Private &amp; Family Holidays</a></div></div>
    <a className="dd" href="/trips">Explore Trips</a>
    <a className="dd" href="/visa-assistance">Visa Assistance</a>
    <div className="dd" tabIndex={0}><a href="/about">About ▾</a><div className="menu"><a href="/about">About us</a><a href="/#reviews">Reviews</a><a href="/faq">FAQ</a><a href="/contact">Contact</a></div></div>
  </div>
  <div className="right">
    <button className="lite" id="lite" aria-pressed="false" title="Lite mode: no animation, faster on slow phones">Lite <i></i></button>
    <a className="ico" href="https://wa.me/447440618746" target="_blank" rel="noopener" aria-label="WhatsApp us"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f0c884" strokeWidth="1.7"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2.2 2.3 4.4 4.6 5l1.3-1.3 2 1-.4 1.6c-3.6.4-8-3.9-8.3-7.4L9.8 8l1 2z" fill="#f0c884" stroke="none"/></svg></a>
    <a className="mybk" href="/my-booking">My Booking</a>
    <a className="cta" href="/request-a-trip">Request a Trip</a>
    <button className="burger" aria-label="Menu">≡</button>
  </div>
</nav>
  );
}
