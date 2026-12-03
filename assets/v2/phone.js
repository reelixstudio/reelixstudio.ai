// The homepage on a phone (≤ 640 px, approved by Danney 2026-12-02; mock: reelix-studio room/docs/mocks/2026-12-02-home-mobile).
// Adds the few pieces a phone needs: a menu, the Film / Real estate pill above the headline, "See all notes", dots under the
// sheets, the five parts as a list, and a bottom dock. Everything added here carries the `hidden` attribute and the class `ph`;
// only phone.css (loaded for ≤ 640 px) shows it, so a wider screen looks exactly as before.
(() => {
  const ROOMU = "https://room.reelixstudio.ai/";
  const make = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  // 1 · header: one row. Open the Room and the rest go in the menu; Film / Real estate moves above the headline.
  const top = document.querySelector(".top");
  const menuBtn = make(`<button class="ph ph-menu" hidden aria-label="Menu" aria-expanded="false" aria-controls="phnav">☰</button>`);
  const nav = make(`<nav class="ph ph-nav" id="phnav" hidden aria-label="Menu">
    <a href="${ROOMU}" data-room>Open the Room</a><a href="danneytee/">Danney Tee</a><a href="mailto:hi@reelixstudio.ai">Contact</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></nav>`);
  top.append(menuBtn, nav);
  const setMenu = (open) => { top.classList.toggle("ph-open", open); menuBtn.setAttribute("aria-expanded", String(open)); menuBtn.textContent = open ? "✕" : "☰"; };
  menuBtn.addEventListener("click", () => setMenu(!top.classList.contains("ph-open")));
  nav.addEventListener("click", (ev) => { if (ev.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (ev) => { if (!ev.target.closest(".top")) setMenu(false); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") setMenu(false); });
  const kind = make(`<div class="ph ph-kind" hidden><div class="swap" data-swap aria-label="Which kind of film"></div></div>`); // a wrapper, so `hidden` wins over .swap's display on wide screens
  document.querySelector("#hero h1").before(kind);
  swapBars(); // home.js fills every [data-swap], this one included, on each project switch

  // 4 · sheets: a swipe row with dots. Tapping a sheet re-renders the section, so the row's place is kept.
  let sheetX = 0;
  document.addEventListener("click", (ev) => { const r = ev.target.closest("#ovab .spick"); if (r) sheetX = r.scrollLeft; }, true);
  function sheets() {
    const row = document.querySelector("#ovab .sheetw ~ .spick"); if (!row || row.nextElementSibling?.classList.contains("ph-dots")) return;
    const n = row.children.length, dots = make(`<div class="ph ph-dots" hidden aria-hidden="true">${"<i></i>".repeat(n)}</div>`);
    row.after(dots); row.scrollLeft = sheetX;
    const mark = () => { const w = row.children[0]?.getBoundingClientRect().width || 1, k = Math.min(n - 1, Math.round(row.scrollLeft / (w + 10)));
      [...dots.children].forEach((d, i) => d.classList.toggle("on", i === k)); };
    row.addEventListener("scroll", () => { sheetX = row.scrollLeft; requestAnimationFrame(mark); }, { passive: true }); mark(); }

  // 5 · notes: the first three, then "See all" opens the rest in place.
  let allNotes = false;
  function notes() {
    const box = document.querySelector("#teamw .tw-r"); if (!box || box.querySelector(".ph-more")) return;
    const n = box.querySelectorAll(".msg").length; if (n <= 3) return;
    const more = make(`<div class="ph ph-more" hidden><button class="btn ghost">See all ${n} notes</button></div>`);
    more.addEventListener("click", () => { allNotes = true; document.querySelector("#teamw").classList.add("ph-all"); });
    box.append(more); document.querySelector("#teamw").classList.toggle("ph-all", allNotes); }

  // 7 · five parts: a plain list on a phone; the stacked cards stay on wider screens.
  // The three lines of words are home.js's "Five parts" caption (brk / bkFrame T[1]); keep them the same.
  function parts() {
    const bk = document.querySelector("#bk"); if (!bk || bk.querySelector(".ph-parts")) return;
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const rows = [...bk.querySelectorAll(".bk-l")].map((l) => {
      const tag = l.querySelector(".bk-tag"), no = (tag.querySelector("b")?.textContent ?? "").replace(/\D/g, ""),
        name = [...tag.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join("").trim(), sub = tag.querySelector("em")?.textContent ?? "",
        bg = (l.querySelector(".bk-mos i, .bk-img")?.style.backgroundImage) || "", pal = l.querySelector(".bk-pal");
      const th = bg ? `<i class="th" style="background-image:${esc(bg)}"></i>` : pal ? `<i class="th pal">${pal.innerHTML}</i>` : "";
      return `<div class="ph-part"><span class="n">${esc(no)}</span><div><b>${esc(name)}</b><small>${esc(sub)}</small></div>${th}</div>`; });
    const watch = bk.querySelector(".bk-play") ? `<button class="btn ghost ph-watch" data-watch="1">${esc(bk.querySelector(".bk-play").textContent)}</button>` : "";
    bk.append(make(`<div class="ph ph-parts" hidden><div class="sec-h"><div><small>Five parts</small><h2>Every film is made of the same parts.</h2><p>Each one is something you saw and approved.</p></div></div><div class="ph-list">${rows.join("")}</div>${watch}</div>`)); }

  const run = () => { sheets(); notes(); parts(); };
  run();
  const mo = new MutationObserver(run);
  ["#ovab", "#teamw", "#bk"].forEach((s) => { const el = document.querySelector(s); if (el) mo.observe(el, { childList: true }); });

  // 8 · after the hero scrolls away, a dock with Open the Room + Join the waitlist; hidden while the waitlist is on screen.
  const dock = make(`<div class="ph ph-dock" hidden><a class="btn ghost" href="${ROOMU}" data-room>Open the Room</a><a class="btn volt" href="#line">Join the waitlist</a></div>`);
  document.body.append(dock);
  const seen = { hero: true, line: false };
  new IntersectionObserver((E) => { E.forEach((x) => (seen[x.target.id] = x.isIntersecting)); dock.classList.toggle("on", !seen.hero && !seen.line); })
    .observe(document.querySelector("#hero"));
  new IntersectionObserver((E) => { E.forEach((x) => (seen[x.target.id] = x.isIntersecting)); dock.classList.toggle("on", !seen.hero && !seen.line); })
    .observe(document.querySelector("#line"));
})();
