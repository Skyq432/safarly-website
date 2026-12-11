/* Safarly inner pages: trip detail + provisional booking. */

/* Sends a form to the website's server. Returns the JSON answer, or { ok:false, message } on any failure. */
window.safarlySend = async (url, data) => {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const j = await r.json().catch(() => ({}));
    return r.ok && j.ok ? j : { ok: false, message: j.message || "We couldn't send this right now. Please try again, or message us on WhatsApp." };
  } catch { return { ok: false, message: "No connection. Check your internet and try again." }; }
};
window.safarlyFail = (btn, label, msg) => {
  btn.disabled = false; btn.textContent = label;
  const box = document.querySelector("#errSum"), list = document.querySelector("#errList");
  if (box && list) { list.innerHTML = ""; const li = document.createElement("li"); li.textContent = msg; list.appendChild(li); box.style.display = "block"; box.focus(); box.scrollIntoView({ block: "center" }); }
};
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
// links to pages not built yet stay put
document.addEventListener("click", e => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });

/* ================= TRIP DETAIL ================= */
if ($("#bookCard")) {
  // trip states the brief asks for: open, few left, sold out (waiting list), postponed (no booking)
  const PAGE = document.querySelector(".page"), BOOK = location.pathname.replace(/\/$/, "") + "/book";
  const SEATS = $("#seats").firstChild.textContent.trim(), FILL = parseFloat($("#seats i").style.width) || 0;
  const S = {
    open: { pill: ["Booking open", "pillx"], seats: SEATS, w: FILL, btn: "Book this trip", href: BOOK, fine: true },
    few: { pill: [PAGE.querySelector("#stPill").textContent, "pillx gold"], seats: SEATS, w: FILL, btn: "Book this trip", href: BOOK, fine: true },
    sold: { pill: ["Sold out", "pillx red"], seats: "", w: 100, btn: "Join the waiting list", href: BOOK + "?waitlist=1", box: "#soldBox" },
    post: { pill: ["Postponed", "pillx grey"], seats: "", w: 0, btn: "", href: "", box: "#postBox" },
  };
  function setState(k) {
    const s = S[k]; PAGE.dataset.state = k;
    $("#stPill").textContent = s.pill[0]; $("#stPill").className = s.pill[1];
    $("#seats").style.display = s.seats ? "block" : "none";
    if (s.seats) { $("#seats").firstChild.textContent = s.seats; $("#seats i").style.width = s.w + "%"; }
    ["#soldBox", "#postBox"].forEach(id => $(id).style.display = s.box === id ? "block" : "none");
    const b = $("#bookBtn"), m = $("#mBook");
    b.style.display = m.style.display = s.btn ? "" : "none";
    b.textContent = m.textContent = s.btn; b.href = m.href = s.href || "#";
    b.classList.toggle("dark", k === "sold");
    $("#bkFine").style.display = s.fine ? "" : "none";
    $(".rooms").style.display = k === "post" ? "none" : "";
    $$(".states button").forEach(x => x.classList.toggle("on", x.dataset.s === k));
  }
  $$(".states button").forEach(b => b.addEventListener("click", () => setState(b.dataset.s)));
  setState(PAGE.dataset.state || "open");
  // "On this page" tabs follow the reader
  const tabs = $$(".tabsT a"), io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) tabs.forEach(t => t.classList.toggle("on", t.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  $$(".sec").forEach(s => io.observe(s));
}

/* ================= PROVISIONAL BOOKING ================= */
if ($("#bform")) {
  const n = { ad: 1, ch: 0, in: 0 }, MAX = 20, kinds = { ad: "Adult", ch: "Child", in: "Infant" };
  const keep = {}; // what the visitor typed in traveller rows, kept when rows are rebuilt
  let soldPreview = new URLSearchParams(location.search).has("soldout"), sending = false;
  const waitlist = new URLSearchParams(location.search).has("waitlist");
  if (waitlist) { $("h1").textContent = $("h1").textContent.replace(/^Book:/, "Join the waiting list:"); $("#sendBtn").textContent = "Join the waiting list"; $(".warn").innerHTML = "ⓘ This trip is sold out. We'll contact you if a place opens. No payment and no passport details now."; }

  function rows() {
    $$("#travs input, #travs select").forEach(i => keep[i.id] = i.value);
    const list = []; ["ad", "ch", "in"].forEach(k => { for (let i = 0; i < n[k]; i++) list.push(k); });
    $("#travs").innerHTML = list.map((k, i) => `
      <div class="trav"><div class="h">Traveller ${i + 1} · ${kinds[k]}${i === 0 && $("#leadTrav").checked && k === "ad" ? " <small style='font-weight:400;color:#5f707c'>(you)</small>" : ""}<span>${k === "ad" ? "12+" : k === "ch" ? "2–11" : "under 2"}</span></div>
        <div class="grid3">
          <div class="fld"><label for="t${i}f">First name</label><input id="t${i}f" autocomplete="${i === 0 ? "given-name" : "off"}" aria-describedby="t${i}f-e"><span class="err" id="t${i}f-e">Enter a first name</span></div>
          <div class="fld"><label for="t${i}l">Last name</label><input id="t${i}l" autocomplete="${i === 0 ? "family-name" : "off"}" aria-describedby="t${i}l-e"><span class="err" id="t${i}l-e">Enter a last name</span></div>
          <div class="fld"><label for="t${i}m">Meal preference</label><select id="t${i}m"><option>No preference</option><option>Nigerian meals</option><option>Vegetarian</option><option>Other (tell us below)</option></select></div>
        </div></div>`).join("");
    $$("#travs input, #travs select").forEach(i => { if (keep[i.id] !== undefined) i.value = keep[i.id]; });
    if ($("#leadTrav").checked && n.ad > 0) { const full = $("#fname").value.trim().split(/\s+/);
      if (full[0] && !$("#t0f").value) $("#t0f").value = full[0]; if (full.length > 1 && !$("#t0l").value) $("#t0l").value = full.slice(1).join(" "); }
    // counters
    const tot = n.ad + n.ch + n.in;
    $$(".count button").forEach(b => { const k = b.dataset.k, d = +b.dataset.d;
      b.disabled = d < 0 ? (n[k] <= (k === "ad" ? 1 : 0)) : tot >= MAX || (k === "in" && n.in >= n.ad); });
    ["ad", "ch", "in"].forEach(k => $("#n-" + k).textContent = n[k]);
    // estimate
    $("#lines").innerHTML = ["ad", "ch", "in"].filter(k => n[k]).map(k => `<div><span>${n[k]} ${kinds[k].toLowerCase()}${n[k] > 1 ? (k === "ch" ? "ren" : "s") : ""}</span></div>`).join("") + `<div class="tot"><span>Price</span><span>On request</span></div>`;
  }
  $$(".count button").forEach(b => b.addEventListener("click", () => { n[b.dataset.k] += +b.dataset.d; rows(); step(); }));
  $("#leadTrav").addEventListener("change", rows);
  $("#fname").addEventListener("blur", rows);
  rows();

  // progress stepper follows the section in view and what's filled
  function step() {
    const a = $("#fname").value && $("#email").value && $("#phone").value, b = $$("#travs input").every(i => i.value.trim());
    $("#st1").className = a ? "done" : "on"; $("#st2").className = a && b ? "done" : (a ? "on" : ""); $("#st3").className = a && b ? "on" : "";
  }
  $("#bform").addEventListener("input", e => { step(); const f = e.target.closest(".fld"); if (f && f.classList.contains("bad")) check(e.target); });

  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), phoneOk = v => /^\+?[\d\s()-]{9,}$/.test(v) && v.replace(/\D/g, "").length >= 9;
  function check(el) {
    const v = el.value.trim(); let ok = true;
    if (el.id === "fname") ok = v.length >= 2;
    else if (el.id === "email") ok = emailOk(v);
    else if (el.id === "phone") ok = phoneOk(v);
    else if (/^t\d+[fl]$/.test(el.id)) ok = v.length >= 1;
    const f = el.closest(".fld"); f.classList.toggle("bad", !ok); el.setAttribute("aria-invalid", !ok); return ok;
  }
  $$("#fname,#email,#phone").forEach(i => i.addEventListener("blur", () => { if (i.value) check(i); }));

  $("#bform").addEventListener("submit", e => {
    e.preventDefault();
    if (sending) return; // a double click sends one request only
    const bad = [];
    [$("#fname"), $("#email"), $("#phone"), ...$$("#travs input")].forEach(i => { if (!check(i)) bad.push([i.id, i.closest(".fld").querySelector(".err").textContent + (/^t\d/.test(i.id) ? ` (traveller ${+i.id.match(/\d+/)[0] + 1})` : "")]); });
    const t = $("#terms").checked; $("#termsL").classList.toggle("bad", !t); $("#terms-e").style.display = t ? "none" : "block"; $("#terms").setAttribute("aria-invalid", !t);
    if (!t) bad.push(["terms", "Please agree to the booking terms to send your request"]);
    if (bad.length) {
      $("#errList").innerHTML = bad.map(([id, m]) => `<li><a href="#${id}">${m}</a></li>`).join("");
      $("#errSum").style.display = "block"; $("#errSum").focus(); $("#errSum").scrollIntoView({ block: "center" });
      $$("#errList a").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); const el = $(a.getAttribute("href")); el.focus(); el.scrollIntoView({ block: "center" }); }));
      return;
    }
    $("#errSum").style.display = "none";
    if (soldPreview && !waitlist) { $("#soldMsg").style.display = "block"; $("#soldMsg").focus(); $("#soldMsg").scrollIntoView({ block: "center" }); return; }
    sending = true; const btn = $("#sendBtn"), label = btn.textContent; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Sending…';
    const kindsList = []; ["ad", "ch", "in"].forEach(k => { for (let i = 0; i < n[k]; i++) kindsList.push(k); });
    safarlySend("/api/booking", {
      tripSlug: location.pathname.split("/")[2], waitlist,
      name: $("#fname").value, email: $("#email").value, phone: $("#phone").value, country: $("#country").value,
      adults: n.ad, children: n.ch, infants: n.in, notes: $("#notes").value,
      consent: $("#terms").checked, marketing: $("#news").checked,
      travellers: kindsList.map((k, i) => ({ first: $("#t" + i + "f").value, last: $("#t" + i + "l").value, kind: k, meal: $("#t" + i + "m").value })),
    }).then(res => {
      sending = false;
      if (!res.ok) return safarlyFail(btn, label, res.message);
      $("#refNo").textContent = res.ref; $("#refMail").textContent = $("#email").value.trim();
      if (res.waitlist) { $(".recv h1").textContent = "You're on the waiting list"; }
      $("#formView").style.display = "none";
      $("#recvView").style.display = "block"; scrollTo(0, 0); $("#recvView").focus();
    });
  });
  $("#waitBtn").addEventListener("click", () => { location.href = location.pathname + "?waitlist=1"; });
  $$(".states button").forEach(b => b.addEventListener("click", () => { soldPreview = b.dataset.b === "sold"; $$(".states button").forEach(x => x.classList.toggle("on", x === b)); $("#soldMsg").style.display = "none"; }));
}
})();
/* Request a Trip + My Booking */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), phoneOk = v => /^\+?[\d\s()-]{9,}$/.test(v) && v.replace(/\D/g, "").length >= 9;
function mark(el, ok) { const f = el.closest(".fld"); if (f) f.classList.toggle("bad", !ok); el.setAttribute("aria-invalid", !ok); return ok; }
function summary(bad) {
  $("#errList").innerHTML = bad.map(([id, m]) => `<li><a href="#${id}">${m}</a></li>`).join("");
  $("#errSum").style.display = "block"; $("#errSum").focus(); $("#errSum").scrollIntoView({ block: "center" });
  $$("#errList a").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); const el = $(a.getAttribute("href")); (el.querySelector("input") || el).focus(); el.scrollIntoView({ block: "center" }); }));
}

/* ---- Request a Trip ---- */
if ($("#rform")) {
  const n = { ad: 2, ch: 0, in: 0 };
  const sync = () => { ["ad", "ch", "in"].forEach(k => $("#n-" + k).textContent = n[k]);
    $$(".count button").forEach(b => { const k = b.dataset.k, d = +b.dataset.d; b.disabled = d < 0 ? n[k] <= (k === "ad" ? 1 : 0) : n.ad + n.ch + n.in >= 40; }); };
  $$(".count button").forEach(b => b.addEventListener("click", () => { n[b.dataset.k] += +b.dataset.d; sync(); })); sync();
  const rules = { when: v => v.length >= 2, fname: v => v.length >= 2, email: emailOk, phone: phoneOk };
  Object.keys(rules).forEach(id => $("#" + id).addEventListener("blur", e => { if (e.target.value) mark(e.target, rules[id](e.target.value.trim())); }));
  let sending = false;
  $("#rform").addEventListener("submit", e => {
    e.preventDefault(); if (sending) return; // a double click sends one request only
    const bad = [];
    Object.keys(rules).forEach(id => { const el = $("#" + id); if (!mark(el, rules[id](el.value.trim()))) bad.push([id, $("#" + id + "-e").textContent]); });
    if (!$$("#dests input:checked").length) bad.push(["dests", "Choose at least one place"]);
    const t = $("#terms").checked; $("#termsL").classList.toggle("bad", !t); $("#terms-e").style.display = t ? "none" : "block";
    if (!t) bad.push(["terms", "Please agree to the privacy notice so we can contact you"]);
    if (bad.length) return summary(bad);
    $("#errSum").style.display = "none";
    sending = true; const btn = $("#sendBtn"), label = btn.textContent; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Sending…';
    safarlySend("/api/request", {
      tripType: ($("input[name=tt]:checked") || {}).value, destinations: $$("#dests input:checked").map(i => i.value),
      when: $("#when").value, flexibility: $("#flex").value, departing: $("#from").value, hotel: $("#hotel").value,
      adults: n.ad, children: n.ch, infants: n.in, budget: $("#budget").value, currency: $("#curr").value, notes: $("#notes").value,
      name: $("#fname").value, email: $("#email").value, phone: $("#phone").value, contactPref: $("#contact").value,
      consent: $("#terms").checked, website: $("#website").value,
    }).then(res => {
      sending = false;
      if (!res.ok) return safarlyFail(btn, label, res.message);
      $("#refNo").textContent = res.ref;
      $("#rqName").textContent = $("#fname").value.trim().split(/\s+/)[0]; $("#rqHow").textContent = $("#contact").value;
      $("#rqView").style.display = "none"; $(".rhero").style.display = "none"; $("#recvView").style.display = "block"; scrollTo(0, 0); $("#recvView").focus();
    });
  });
}

/* ---- My Booking ---- */
if ($("#mbOut")) {
  const show = m => { document.querySelector(".page").dataset.mb = m; $$(".states button").forEach(b => b.classList.toggle("on", b.dataset.m === m)); scrollTo(0, 0); };
  $$(".states button").forEach(b => b.addEventListener("click", () => show(b.dataset.m)));
  $("#signOut").addEventListener("click", e => { e.preventDefault(); show("out"); });
  $("#backIn").addEventListener("click", e => { e.preventDefault(); show("in"); });
  $("#sform").addEventListener("submit", e => {
    e.preventDefault();
    const em = $("#semail"), rf = $("#sref"), a = mark(em, emailOk(em.value.trim())), b = mark(rf, /^S[PF]-[A-Z0-9]{4,6}$/i.test(rf.value.trim()));
    if (!a || !b) { (a ? rf : em).focus(); return; }
    $("#sentTo").textContent = em.value.trim(); $("#sent").style.display = "block"; $("#sbtn").textContent = "Send the link again";
  });
  $$(".dt a").forEach(a => a.addEventListener("click", e => { e.preventDefault();
    $$(".dt a").forEach(x => x.classList.toggle("on", x === a)); $$(".tpanel").forEach(p => p.classList.toggle("on", p.id === "t-" + a.dataset.t)); }));
}
})();
/* Explore Trips filters, FAQ search, Contact form */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---- Explore: filter by type, departure city and month; sort by date ---- */
if ($("#eGrid")) {
  let type = "all";
  const grid = $("#eGrid"), cards = $$("#eGrid .tcard");
  function apply() {
    const from = $("#fFrom").value, month = $("#fMonth").value, late = $("#fSort").value === "late";
    let n = 0;
    cards.forEach(c => {
      const ok = (type === "all" || c.dataset.type === type) && (from === "all" || c.dataset.from === from || c.dataset.from === "ANY")
        && (month === "all" || c.dataset.month === month || c.dataset.month === "9999");
      c.classList.toggle("hide", !ok); if (ok) n++;
    });
    cards.slice().sort((a, b) => (late ? -1 : 1) * a.dataset.month.localeCompare(b.dataset.month)).forEach(c => grid.appendChild(c));
    $("#resCount").innerHTML = `<b>${n} trip${n === 1 ? "" : "s"}</b> match`;
    $("#eEmpty").style.display = n ? "none" : "block";
  }
  $$("#fType button").forEach(b => b.addEventListener("click", () => { type = b.dataset.v; $$("#fType button").forEach(x => x.classList.toggle("on", x === b)); apply(); }));
  ["#fFrom", "#fMonth", "#fSort"].forEach(id => $(id).addEventListener("change", apply));
  // arriving from a homepage or category search: ?type=umrah
  const q = new URLSearchParams(location.search).get("type"); if (q) { const b = $(`#fType button[data-v="${q}"]`); if (b) b.click(); }
  apply();
}

/* ---- FAQ: topic chips + live search ---- */
if ($("#faqL")) {
  let cat = "all";
  const items = $$("#faqL details"), heads = $$("#faqL h3");
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  items.forEach(d => { d._q = d.querySelector("summary").textContent; d._a = d.querySelector("p").textContent; });
  function apply() {
    const q = $("#fq").value.trim().toLowerCase(); let n = 0;
    items.forEach(d => {
      const ok = (cat === "all" || d.dataset.c === cat) && (!q || (d._q + " " + d._a).toLowerCase().includes(q));
      d.classList.toggle("hide", !ok); if (ok) n++;
      const re = q ? new RegExp(`(${esc(q)})`, "ig") : null;
      d.querySelector("summary").innerHTML = re ? d._q.replace(re, "<mark>$1</mark>") : d._q;
      d.querySelector("p").innerHTML = re ? d._a.replace(re, "<mark>$1</mark>") : d._a;
      if (q && ok && d._a.toLowerCase().includes(q)) d.open = true;
    });
    heads.forEach(h => h.classList.toggle("hide", !items.some(d => d.dataset.c === h.dataset.c && !d.classList.contains("hide"))));
    $("#fEmpty").style.display = n ? "none" : "block";
  }
  $("#fq").addEventListener("input", apply);
  $$("#fcats button").forEach(b => b.addEventListener("click", () => { cat = b.dataset.c; $$("#fcats button").forEach(x => x.classList.toggle("on", x === b)); apply(); }));
}

/* ---- Contact form ---- */
if ($("#cform")) {
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const mark = (el, ok) => { el.closest(".fld").classList.toggle("bad", !ok); el.setAttribute("aria-invalid", !ok); return ok; };
  let sending = false;
  $("#cform").addEventListener("submit", e => {
    e.preventDefault(); if (sending) return;
    const bad = [];
    if (!mark($("#fname"), $("#fname").value.trim().length >= 2)) bad.push(["fname", "Enter your name"]);
    if (!mark($("#email"), emailOk($("#email").value.trim()))) bad.push(["email", "Enter an email like name@example.com"]);
    if (!mark($("#msg"), $("#msg").value.trim().length >= 3)) bad.push(["msg", "Write a short message"]);
    const t = $("#terms").checked; $("#termsL").classList.toggle("bad", !t); $("#terms-e").style.display = t ? "none" : "block";
    if (!t) bad.push(["terms", "Please agree to the privacy notice so we can reply"]);
    if (bad.length) {
      $("#errList").innerHTML = bad.map(([id, m]) => `<li><a href="#${id}">${m}</a></li>`).join("");
      $("#errSum").style.display = "block"; $("#errSum").focus(); return;
    }
    $("#errSum").style.display = "none";
    sending = true; $("#cbtn").disabled = true; $("#cbtn").innerHTML = '<span class="spin"></span>Sending…';
    const btn = $("#cbtn"), label = "Send message";
    safarlySend("/api/contact", {
      name: $("#fname").value, email: $("#email").value, phone: $("#phone").value, topic: $("#topic").value,
      message: $("#msg").value, consent: $("#terms").checked, website: $("#website").value,
    }).then(res => {
      sending = false;
      if (!res.ok) return safarlyFail(btn, label, res.message);
      btn.style.display = "none"; $("#csent").style.display = "block";
    });
  });
}
})();

/* ---- Visa: "What do I need?" checker, checklist progress, destination tabs ---- */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
if (!$("#vcheck")) return;
const L = { sa: [["GOV.UK · Saudi Arabia", "https://www.gov.uk/foreign-travel-advice/saudi-arabia/entry-requirements"], ["Health rules for Umrah", "https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf"]],
  ma: [["GOV.UK · Morocco", "https://www.gov.uk/foreign-travel-advice/morocco/entry-requirements"], ["Morocco e-visa portal", "https://www.acces-maroc.ma"]],
  al: [["GOV.UK · Albania", "https://www.gov.uk/foreign-travel-advice/albania/entry-requirements"], ["Albania e-visa portal", "https://e-visa.al"]],
  qa: [["GOV.UK · Qatar", "https://www.gov.uk/foreign-travel-advice/qatar/entry-requirements"], ["Hayya (Qatar visas)", "https://hayya.qa"]] };
const R = {
  "uk-sa": ["need", "eVisa or visa waiver needed", "Apply before you fly, or on arrival at an international airport.", ["Umrah is allowed outside the Hajj season", "Passport valid for 6+ months from arrival", "Meningitis ACWY vaccine, 10+ days before", "Umrah permit (Nusuk): we arrange it on our trips"]],
  "ng-sa": ["need", "Umrah visa needed, applied in advance", "Usually through a licensed agent with a Nusuk booking, or the consulate.", ["Online eVisa and visa on arrival usually aren't open to Nigerian passports", "Passport valid for 6+ months", "Meningitis ACWY 10+ days before, polio 4+ weeks before", "Yellow fever certificate when travelling from Nigeria"]],
  "uk-ma": ["ok", "No visa for up to 90 days", "For tourism. Check your passport before you go.", ["Passport valid 3+ months on entry (we suggest 6)", "Make sure your passport is stamped on arrival", "Have your return ticket and hotel details"]],
  "ng-ma": ["need", "Visa needed", "An online e-visa may be possible if you hold a valid UK, US or Schengen visa. Otherwise apply at the embassy.", ["Return ticket and hotel booking", "Passport with plenty of validity", "Confirm details on the official portal"]],
  "uk-al": ["ok", "No visa for up to 90 days in 180", "Check your passport dates carefully.", ["Valid 3+ months after the day you leave Albania", "Issued within the last 10 years"]],
  "ng-al": ["need", "Visa or e-visa usually needed", "Some holders of valid UK, US or Schengen visas may be exempt. Sources disagree, so check officially.", ["Apply online before you travel", "Check the exemption rules on the e-visa site"]],
  "uk-qa": ["ok", "Free visa waiver on arrival, 30 days", "For tourism. It can be extended before it runs out.", ["Passport valid 6+ months", "Return ticket and hotel booking"]],
  "ng-qa": ["need", "Visa needed before you travel", "Apply on Qatar's official Hayya platform.", ["Passport valid 6+ months and a digital photo", "Hotel booking, return ticket and proof of funds", "Health insurance may be required"]],
};
function show() {
  const p = $("#vPass").value, d = $("#vDest").value, k = `${p}-${d}`;
  const r = R[k] || ["check", "Check the rules for your passport", "Rules depend on your nationality. Tell us your passport and we'll check with you.", ["Start with the official links below", "Or message us and we'll look it up together"]];
  const ic = { ok: "✓", need: "!", check: "?" }[r[0]];
  $("#vRes").innerHTML = `<div class="vc-verdict ${r[0]}"><i>${ic}</i><div><b>${r[1]}</b>${r[2]}</div></div>
    <ul class="vc-list">${r[3].map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="vc-links">${L[d].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}<a class="s" href="#guides" data-g="${d}">Full guide ↓</a></div>`;
  $("#vRes a[data-g]").addEventListener("click", () => tab(d));
}
function tab(g) { $$(".dtabs button").forEach(b => b.classList.toggle("on", b.dataset.g === g)); $$(".gpanel").forEach(p => p.classList.toggle("on", p.id === "g-" + g)); }
$("#vPass").addEventListener("change", show); $("#vDest").addEventListener("change", show); show();
$$(".dtabs button").forEach(b => b.addEventListener("click", () => tab(b.dataset.g)));
const boxes = $$("#clist input"), prog = () => { const n = boxes.filter(b => b.checked).length; $("#cBar").style.width = n * 10 + "%"; $("#cTxt").textContent = `${n} of 10 ready`; };
boxes.forEach(b => b.addEventListener("change", prog)); prog();
})();

/* hero search forms on category pages: jump to the trip list instead of reloading */
document.querySelectorAll("form.csearch").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); const l = document.getElementById("trips-list"); if (l) l.scrollIntoView({ behavior: "smooth" }); }));
/* footer "Cookies" link reopens the consent choices */
document.querySelectorAll("[data-cookies]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); window.dispatchEvent(new Event("safarly:cookies")); }));

/* ---- Trip photo viewer: "See all N photos" ---- */
(() => {
const gal = document.querySelector(".gal[data-photos]"); if (!gal) return;
let photos = []; try { photos = JSON.parse(gal.dataset.photos); } catch {}
if (photos.length < 2) return;
let box = null, i = 0, opener = null;
const show = () => { box.querySelector("img").src = photos[i]; box.querySelector(".ct").textContent = `${i + 1} of ${photos.length}`; };
const go = d => { i = (i + d + photos.length) % photos.length; show(); };
const close = () => { box.remove(); box = null; document.removeEventListener("keydown", key); document.body.style.overflow = ""; if (opener) opener.focus(); };
const key = e => {
  if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
  else if (e.key === "Tab") { const f = [...box.querySelectorAll("button")], k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
};
gal.addEventListener("click", e => {
  const b = e.target.closest("[data-open]"); if (!b) return;
  opener = b; i = +b.dataset.open || 0;
  box = document.createElement("div"); box.className = "lbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Trip photos");
  box.innerHTML = '<img alt=""><button class="x" type="button" aria-label="Close">✕</button><button class="pv" type="button" aria-label="Previous photo">‹</button><button class="nx" type="button" aria-label="Next photo">›</button><div class="ct" aria-live="polite"></div>';
  box.querySelector(".x").onclick = close; box.querySelector(".pv").onclick = () => go(-1); box.querySelector(".nx").onclick = () => go(1);
  box.addEventListener("click", ev => { if (ev.target === box) close(); });
  let x0 = null; box.addEventListener("touchstart", ev => { x0 = ev.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", ev => { if (x0 === null) return; const dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
  document.body.appendChild(box); document.body.style.overflow = "hidden"; document.addEventListener("keydown", key);
  show(); box.querySelector(".x").focus();
});
})();
