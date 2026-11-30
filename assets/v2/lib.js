// The reelixstudio.ai homepage (approved mock room/docs/mocks/2026-11-29-homepage/final.html, 2026-11-30). Real content from the two demo projects, read 2026-11-29.
const B = "assets/v2/", { CARDS, projects } = window.DB;
const UC = [{ p: projects[1], f: projects[1].films[0], k: "Film", s: "A short story film with narration and voices", poster: B + "media/land-hero.jpg", pics: { team: B + "media/land-group.jpg", edit: B + "media/land-run.jpg", review: B + "media/land-fire.jpg", motion: B + "media/land-chains.jpg" } }, { p: projects[0], f: projects[0].films[0], k: "Real estate", s: "A listing film, from the listing photos" }];
const RE = UC[1];
let P = UC[0].p, F = UC[0].f, uc = 0, cur = 1;
const $ = (s) => document.querySelector(s), e = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const img = (p) => B + p, toast = (t) => { const d = $("#toast"); d.textContent = t; d.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => d.classList.remove("on"), 2600); };
const st = (n) => F.st[n - 1], at = () => Math.min(7, (F.st.findIndex((s) => s !== "a") + 1) || 7), cover = (f = F) => img(f.cut?.poster ?? f.cover);
// the pictures a film has, by what they are. The 3D piece reads this too.
window.demoPics = () => ({ title: F.title, clock: F.cut?.clock ?? "", url: UC[uc].loop ?? F.cut?.url ?? "", poster: UC[uc].poster ?? cover(), groups: [["Look", P.library.map((r) => img(r.img)), "references"], ["Story", F.ideas?.some((i) => i.f.length) ? F.ideas.filter((i) => i.chosen).flatMap((i) => i.f.map((_, k) => img(`img/idea-${i.l}${k + 1}.jpg`))) : (F.sheets ?? []).map((q) => img(`img/${q[2]}.jpg`)), F.ideas?.some((i) => i.f.length) ? "frames" : "sheets"], ["Shots", (F.shots ?? []).filter((q) => q.img).map((q) => img(q.img)), "stills"]] });

function ucbar() { $("#uc").innerHTML = UC.map((u, i) => `<button class="${i === uc ? "on" : ""}" data-uc="${i}"><b>${u.k}</b><small>${e(u.f.title)}</small></button>`).join(""); }
function track() { $("#track").innerHTML = CARDS.map((c, k) => { const s = st(k + 1); return `<button class="ts ${s} ${k + 1 === cur ? "cur" : ""}" data-n="${k + 1}"><i>${s === "a" ? "✓" : ""}</i><b>${c.name}</b></button>`; }).join("<u></u>"); }
function body(n) {
  const s = st(n), next = `<div class="next"><b>Not there yet.</b><p>This film is on ${CARDS[at() - 1].name}. ${CARDS[n - 1].name} unlocks when ${CARDS[Math.max(0, n - 2)].name} is approved. We'd rather show you where it really is than a finished-looking page.</p></div>`;
  if (s === "c") return next;
  const lines = (L) => `<div class="lines">${L.map(([k, v]) => `<div><small>${e(k)}</small><p>${e(v)}</p></div>`).join("")}</div>`, strip = (A) => A.length ? `<div class="strip4">${A.slice(0, 6).map((u) => `<img src="${u}" alt="" loading="lazy">`).join("")}</div>` : "";
  if (n === 1) { const own = (F.brief ?? []).filter((l) => l[1]), L = own.length ? own.slice(0, 3) : P.brief.filter((l) => ["Feel", "Never show"].includes(l[0])); return lines(L); }
  if (n === 2) return (F.look ? `<div class="pal">${F.look.palette.map((c) => `<i style="background:${c}"></i>`).join("")}</div>` + lines(F.look.lines.filter((l) => ["Feel", "Light", "Camera"].includes(l[0]))) : `<p class="why">This film uses its project's library. Its own look card comes next.</p>`) + strip(P.library.map((r) => img(r.img)));
  if (n === 3) { const ch = (F.ideas ?? []).find((i) => i.chosen), pics = (F.ideas ?? []).some((i) => i.f.length);
    return `<div class="ideas ${pics ? "" : "txt"}">${(F.ideas ?? []).map((i) => `<figure class="${i.chosen ? "on" : ""}">${pics ? `<span class="m9">${i.f.map((_, k) => `<img src="${img(`img/idea-${i.l}${k + 1}.jpg`)}" alt="">`).join("")}</span>` : ""}<figcaption><b>${e(i.l)} · ${e(i.t)}</b>${i.chosen ? "<em>picked</em>" : ""}</figcaption></figure>`).join("")}</div>${ch?.why ? `<p class="why">${e(ch.why)}</p>` : ""}${strip((F.sheets ?? []).map((q) => img(`img/${q[2]}.jpg`)))}`; }
  if (n === 4) { const A = (F.shots ?? []).filter((q) => q.img); return A.length ? `<div class="shots">${A.map((q) => `<img src="${img(q.img)}" alt="${e(q.name)}" title="${e(q.id + " · " + q.name)}" loading="lazy">`).join("")}</div><p class="why">${F.shots.length} shots in all.</p>` : next; }
  if (n === 5 || n === 6) { if (!F.cut) return next; const c = F.cut, pl = c.url ? `<video class="film" controls preload="none" poster="${img(c.poster)}" src="${c.url}"></video>` : `<a class="film yt" href="${c.yt}" target="_blank" rel="noopener"><img src="${img(c.poster)}" alt=""><span>▶ Watch on YouTube</span></a>`;
    return n === 5 ? pl + ((F.shots ?? []).some((q) => q.img) ? `<div class="tl"><div class="v">${F.shots.filter((q) => q.img).map((q) => `<i style="background-image:url(${img(q.img)})"></i>`).join("")}</div><div class="m"><i>Music</i></div></div>` : "") + `<ul class="facts">${c.facts.map((t) => `<li>${e(t)}</li>`).join("")}</ul>` : `<div class="fin"><img src="${img(c.poster)}" alt=""><div><b>${e(F.title)}</b><p>${e(CARDS[5].makes)}</p></div></div>`; }
  return `<div class="next"><b>${s === "o" ? "This is where the film is now." : "Closed."}</b><p>${e(CARDS[6].job)} ${e(CARDS[6].makes)}</p></div>`;
}

const fill = (t) => (t ?? "").replace(/\{(\w+)\}/g, (_, k) => e(String(({ refs: P.libCount, shots: F.shots?.length, pick: (F.ideas ?? []).find((i) => i.chosen)?.l, clock: F.cut?.clock, cutnote: F.cut?.label ?? "cut to its own music", cut: F.cut?.label ?? "Cut " + F.cut?.n, price: "credits; you see the price first" })[k] ?? "")));
const pick = (i) => { uc = i; P = UC[i].p; F = UC[i].f; };
