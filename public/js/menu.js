/* phone menu: the ≡ button opens a drawer with every link (all pages) */
(() => {
  const b = document.querySelector(".burger"); if (!b) return;
  const d = document.createElement("div"); d.className = "drawer"; d.setAttribute("aria-hidden", "true");
  d.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="Menu"><button class="x" aria-label="Close menu">×</button>
    <h5>Umrah</h5><a class="l" href="/umrah#ways">Group Umrah</a><a class="l" href="/umrah#ways">Personalised Umrah</a><a class="l" href="/umrah#trips-list">All Umrah trips</a>
    <h5>Holidays</h5><a class="l" href="/holidays#ways">Girls' Trips</a><a class="l" href="/holidays#ways">Guys' Trips</a><a class="l" href="/holidays#ways">Private &amp; family</a>
    <h5>Safarly</h5><a class="l" href="/trips">Explore trips</a><a class="l" href="/visa-assistance">Visa assistance</a><a class="l" href="/about">About us</a><a class="l" href="/#reviews">Reviews</a><a class="l" href="/faq">FAQ</a><a class="l" href="/contact">Contact</a><a class="l" href="/my-booking">My Booking</a>
    <a class="cta" href="/request-a-trip">Request a Trip</a><a class="wa2" href="https://wa.me/447440618746" target="_blank" rel="noopener">WhatsApp us</a></div>`;
  document.body.appendChild(d);
  const open = o => { d.classList.toggle("open", o); d.setAttribute("aria-hidden", !o); b.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; if (o) d.querySelector(".x").focus(); else b.focus(); };
  b.setAttribute("aria-expanded", "false");
  b.addEventListener("click", () => open(true));
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".x") || e.target.closest("a")) open(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && d.classList.contains("open")) open(false); });
})();
