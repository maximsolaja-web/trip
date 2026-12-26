"use strict";
{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const url = v => /^https?:\/\//i.test(v || "") ? v : "";
const LS = "zermatt-plan-v1";
const DAYS = ["2026-12-26","2026-12-27","2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01"];
const at = i => Date.parse(`${i.date}T${i.time || "23:59"}:00+01:00`); // Zermatt is CET (+01:00) all trip
const dfmt = (d, o) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", {timeZone: "UTC", ...o});
const long = d => dfmt(d, {weekday: "long", month: "long", day: "numeric"});
const t12 = t => { if (!t) return "Time to set"; const [h, m] = t.split(":"); return `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}`; };
const slug = d => (d.slice(5, 7) === "12" ? "dec-" : "jan-") + +d.slice(8);

let mem = {}, pending = {}, db = null, dl = null, sampler = null, unitF = false, draft = null, placing = null, linked = null;
try { const s = JSON.parse(localStorage.getItem(LS) || "{}"); mem = s.mem || {}; pending = s.pending || {}; unitF = !!s.unitF; } catch {}
const keep = () => { try { localStorage.setItem(LS, JSON.stringify({mem, pending, unitF})); } catch {} };

// Standalone share links carry the edits in the hash; hosted copies share live data instead.
if (/^#t-/.test(location.hash)) {
  try {
    const got = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(3).replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))));
    if (got && typeof got === "object" && !Array.isArray(got)) { linked = mem; mem = {...mem, ...got}; keep(); }
  } catch {}
  history.replaceState(null, "", "#plan");
}

const str = v => typeof v === "string" ? v : "";
const tidy = (v, id) => ({...v, id, time: /^\d\d:\d\d$/.test(v.time) ? v.time : "", who: str(v.who), notes: str(v.notes)});
const items = () => {
  const m = new Map(BASE.map(i => [i.id, i]));
  for (const o of [mem, pending]) for (const [k, v] of Object.entries(o)) if (v && DAYS.includes(v.date)) m.set(k, tidy(v, k));
  return [...m.values()].filter(i => !i.deleted).sort((a, b) => at(a) - at(b));
};
const key = s => str(s).normalize("NFD").replace(/[^a-z0-9]/gi, "").toLowerCase();
const same = (name, base) => !!base && key(name).includes(key(base.name));
// A booking keeps its original rid; a different name hides the old restaurant's facts, and typing the name back restores them.
const placeOf = (i, rid) => {
  const base = PLACES[rid || i.rid], c = (rid ? i.opt?.[rid] : i.custom) || {};
  return base && (!c.name || same(c.name, base)) ? {...base, ...c} : {photos: c.name ? lunchAt(c.name)?.photos : undefined, ...c, name: c.name || "Plan"};
};
const opts = i => i.options ? i.options.map(r => placeOf(i, r)) : [placeOf(i)];
const chosen = i => i.options ? (i.pick ? placeOf(i, i.pick) : null) : placeOf(i);
const title = i => chosen(i)?.name || opts(i).map(p => p.name).join(" or ");
const gmaps = p => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([p.name, p.address || "Zermatt, Switzerland"].join(", "));

let tt;
const toast = (msg, act, fn) => {
  const t = $("#toast"); t.textContent = ""; t.append(Object.assign(document.createElement("span"), {textContent: msg}));
  if (act) t.append(Object.assign(document.createElement("button"), {textContent: act, onclick() { t.hidden = true; fn(); }}));
  t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 7000);
};
const clean = o => JSON.parse(JSON.stringify(o));
let flushing = false;
const flush = async () => {
  if (!db || flushing) return; flushing = true;
  for (let k; (k = Object.keys(pending)[0]);) {
    const v = pending[k];
    try { await db.doc("plan/" + k).set(v); mem[k] = v; if (pending[k] === v) delete pending[k]; }
    catch (e) {
      // invalid_argument is how the store refuses a view-only visitor; keeping the edit would hide everyone else's updates.
      if (e?.code === "invalid_argument") { delete pending[k]; draw(); toast("You can view this plan but not change it. Ask for edit access."); continue; }
      toast("Saved on this device. It will sync when the connection is back."); setTimeout(flush, 30000); break;
    }
  }
  keep(); flushing = false;
};
const save = i => { const c = clean(i); if (db) pending[i.id] = c; else { mem[i.id] = c; if (self.claude) pending[i.id] = c; } keep(); draw(); flush(); };

/* pictures */
const blank = `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#2b4e3c" d="M0 0h400v260H0z"/><path fill="#1d3a2c" d="M0 190l110-90 70 60 80-90 140 120v70H0z"/><path fill="#8a5630" d="M120 130h160v90H120z"/><path fill="#f6eedd" d="M100 134l100-62 100 62z"/><path fill="#e0ae6c" d="M142 156h34v28h-34zM224 156h34v28h-34z"/><path fill="#5d3518" d="M186 170h28v50h-28z"/></svg>`;
const photo = (p, n = 0) => { const f = p.photos?.[n]; return f ? `<img src="${esc(f.src)}" alt="${esc(f.alt)}">` : blank; };

/* weather */
const wx = {data: WEATHER, live: false};
const kind = c => c === 0 ? ["Clear", "sun"] : c <= 2 ? ["Partly cloudy", "part"] : c === 3 ? ["Overcast", "cloud"] : c <= 48 ? ["Fog", "cloud"] : c <= 67 || (c >= 80 && c <= 82) ? ["Rain", "rain"] : c <= 77 || c <= 86 ? ["Snow", "snow"] : ["Thunderstorm", "rain"];
const cl = '<path fill="#e9dcc1" d="M8 23a5 5 0 0 1 .5-10A7 7 0 0 1 22 11.500a5.800 5.800 0 0 1 1 11.500z"/>';
const ic = {sun: '<circle cx="16" cy="16" r="6" fill="#e0ae6c"/><path stroke="#e0ae6c" stroke-width="2" d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3"/>', part: '<circle cx="21" cy="10" r="6" fill="#e0ae6c"/>' + cl, cloud: cl, rain: cl + '<path stroke="#9cc4d8" stroke-width="2" d="M10 25l-1 4M16 25l-1 4M22 25l-1 4"/>', snow: cl + '<g fill="#fff"><circle cx="10" cy="27" r="1.700"/><circle cx="16" cy="29" r="1.700"/><circle cx="22" cy="27" r="1.700"/></g>'};
const deg = c => Math.round(unitF ? c * 9 / 5 + 32 : c) + "°";
const weather = d => {
  const w = wx.data?.days?.[d];
  if (!w) return `<div class="wx"><a href="https://www.meteoswiss.admin.ch/local-forecasts/zermatt/3920.html">See the Zermatt forecast</a></div>`;
  const [n, i] = kind(w.code);
  return `<div class="wx"><svg viewBox="0 0 32 32" aria-hidden="true">${ic[i]}</svg><span>${n}, ${deg(w.max)} / ${deg(w.min)}${unitF ? "F" : "C"}${(w.mm ?? 0) >= 1 ? `, ${Math.round(w.mm)} mm precipitation` : ""}</span></div>`;
};
const loadWeather = async () => {
  try {
    const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=46.0207&longitude=7.7491&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Europe%2FZurich&start_date=" + DAYS[0] + "&end_date=" + DAYS[6]);
    if (!r.ok) return; const d = (await r.json()).daily, days = {};
    d.time.forEach((k, n) => { if (d.weather_code[n] != null) days[k] = {code: d.weather_code[n], max: d.temperature_2m_max[n], min: d.temperature_2m_min[n], mm: d.precipitation_sum[n]}; });
    wx.data = {asOf: new Date().toISOString(), source: "Open-Meteo", days}; wx.live = true;
    try { localStorage.setItem("zermatt-wx", JSON.stringify(wx.data)); } catch {}
    draw();
  } catch {}
};
try { const w = JSON.parse(localStorage.getItem("zermatt-wx")); if (w && (!wx.data || w.asOf > wx.data.asOf)) wx.data = w; } catch {}

/* views */
const card = i => {
  const ps = i.options && !i.pick ? opts(i) : [chosen(i)], p = ps[0], undecided = ps.length > 1;
  const pics = undecided ? `<div class="duo">${ps.map(q => `<div class="hero">${photo(q)}</div>`).join("")}</div>` : `<div class="hero">${photo(p)}<span class="t">${t12(i.time)}</span></div>`;
  return `<a class="card" href="#${slug(i.date)}">${pics}<div class="pad"><h3>${esc(title(i))}</h3><p class="sub">${undecided ? `${t12(i.time)}. Tap to choose one.` : esc([p.cuisine, p.price].filter(Boolean).join(" · "))}</p>${i.who ? `<p>With ${esc(i.who)}</p>` : ""}</div></a>`;
};
const empty = d => `<div class="empty"><h3>No plan yet</h3><p>Leave the evening free, or add a restaurant.</p><button class="btn lite" data-add="${d}">Add a plan</button>${BASE.filter(b => b.date === d && (pending[b.id] || mem[b.id])?.deleted).map(b => `<button class="btn ghost" data-restore="${b.id}">Restore ${esc(title(b))}</button>`).join("")}</div>`;
const plan = () => {
  const all = items();
  return `<div class="head"><h2>Your week</h2><button class="ghost btn" data-unit>Show °${unitF ? "C" : "F"}</button></div>` + DAYS.map(d => {
    const its = all.filter(i => i.date === d), past = Date.now() > Date.parse(d + "T23:59:00+01:00");
    return `<section class="day"><a class="date${past ? " past" : ""}" href="#${slug(d)}" aria-label="${long(d)}">${dfmt(d, {weekday: "short"})}<b>${+d.slice(8)}</b>${dfmt(d, {month: "short"})}</a><div>${weather(d)}<div class="stack">${its.length ? its.map(card).join("") : empty(d)}</div></div></section>`;
  }).join("") + (wx.data ? `<p class="credit">Forecast from ${esc(wx.data.source)}, ${wx.live ? "updated just now" : "saved " + new Date(wx.data.asOf).toLocaleString("en-US", {month: "short", day: "numeric", hour: "numeric", minute: "2-digit"})}. <a href="https://www.meteoswiss.admin.ch/local-forecasts/zermatt/3920.html">Latest from MeteoSwiss</a></p>` : "");
};
const detail = (i, p, rid) => {
  const ph = p.photos?.length ? p.photos : [null], site = url(p.site), res = url(p.reserve), menu = url(p.menu?.url || p.menuUrl), found = p.menu ? p.menu.found : !!menu;
  const best = menu || site || gmaps(p);
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
  return `<article class="card detail"><div class="gwrap"><div class="gal" tabindex="0" aria-label="Photos of ${esc(p.name)}">${ph.map((f, n) => `<figure>${f ? photo(p, n) : blank}${f?.credit ? `<figcaption>${esc(f.credit)}</figcaption>` : ""}</figure>`).join("")}</div>${ph.length > 1 ? `<button class="nav p" data-g="-1" aria-label="Previous photo">‹</button><button class="nav n" data-g="1" aria-label="Next photo">›</button>` : ""}</div>
<div class="pad"><h3>${esc(p.name)}</h3><p class="sub">${long(i.date)}, ${t12(i.time)}</p>${p.warn ? `<p class="warn">${esc(p.warn)}</p>` : ""}
${!rid && !p.xy && lunchAt(p.name) ? `<p><a class="btn wood" href="#ski-${lunchAt(p.name).id}" style="margin-top:12px">See it on the ski map</a></p>` : ""}<div class="acts"><a class="btn" href="${esc(gmaps(p))}" target="_blank" rel="noopener">Google Maps</a>${site ? `<a class="btn line" href="${esc(site)}" target="_blank" rel="noopener">Website</a>` : ""}${res && res !== site ? `<a class="btn line" href="${esc(res)}" target="_blank" rel="noopener">Reservations</a>` : ""}<a class="btn wood" href="${esc(best)}" target="_blank" rel="noopener">${found ? esc(p.menu?.label || "Menu") : "Best available link"}</a></div>${found ? "" : `<p class="nf">Menu not found</p>`}
<dl>${row("Address", esc(p.address))}${row("Phone", p.phone ? `<a href="tel:${esc(p.phone.replace(/[^+\d]/g, ""))}">${esc(p.phone)}</a>` : "")}${row("Price", esc(p.price))}${row("Cuisine", esc(p.cuisine))}${row("Dress code", esc(p.dress || "None stated"))}${row("Hours", esc(p.hours))}${row("Coming", esc(i.who))}</dl>
${i.notes ? `<h3 class="sec">Notes</h3><p class="note">${esc(i.notes)}</p>` : ""}
${p.dishes?.length ? `<h3 class="sec">${esc(p.dishTitle || "Signature dishes")}</h3>${p.dishes.map(([n, d]) => `<div class="dish"><b>${esc(n)}</b>${esc(d)}</div>`).join("")}` : ""}
<div class="acts"><button class="btn" data-edit="${esc(i.id)}|${esc(rid)}">Edit or add notes</button><button class="btn line" data-del="${esc(i.id)}">Delete</button></div></div></article>`;
};
const dayView = d => {
  const its = items().filter(i => i.date === d);
  return `<div class="head"><div><a href="#plan">Back to the week</a><h1>${long(d)}</h1></div><button class="btn lite" data-add="${d}">Add</button></div>${weather(d)}<div class="stack">${its.map(i => {
    if (!i.options) return detail(i, placeOf(i));
    const sw = `<div class="pick" role="group" aria-label="Choose the restaurant">${i.options.map(r => `<button data-pick="${esc(i.id)}|${esc(r)}" aria-pressed="${i.pick === r}">${esc(placeOf(i, r).name)}</button>`).join("")}</div>`;
    return `<div>${sw}<div class="stack">${(i.pick ? [i.pick] : i.options).map(r => detail(i, placeOf(i, r), r)).join("")}</div>${i.pick ? `<p style="margin-top:12px"><button class="ghost btn" data-pick="${esc(i.id)}|">Show both options again</button></p>` : ""}</div>`;
  }).join("") || empty(d)}</div>`;
};

/* map */
const cam = {village: null, ski: null}; // view box per map
const mapView = () => {
  const ps = items().flatMap(i => (i.pick ? [i.pick] : i.options || [i.rid]).map(r => ({i, p: i.options ? placeOf(i, r) : placeOf(i)})));
  const on = ps.filter(x => x.p.xy), hut = p => !p.xy && lunchAt(p.name);
  const W = VILLAGE;
  if (W && !cam.village) { const xs = on.map(x => x.p.xy[0]), ys = on.map(x => x.p.xy[1]), pad = 110; cam.village = on.length ? {x: Math.min(...xs) - pad, y: Math.min(...ys) - 2.4 * pad, w: Math.max(...xs) - Math.min(...xs) + 2 * pad, h: Math.max(...ys) - Math.min(...ys) + 3 * pad} : {x: 0, y: 0, w: 900, h: 900}; }
  const svg = W ? `<div class="mapw"><svg id="map" data-m="village" role="group" aria-label="Map of Zermatt with the restaurants pinned"><image href="${W.src}" width="${W.w}" height="${W.h}"/><g id="pins">${on.map(({i, p}) => `<a href="#${slug(i.date)}" aria-label="${esc(p.name)}, ${long(i.date)}"><g data-x="${p.xy[0]}" data-y="${p.xy[1]}"><path d="M0 0C-5-12-17-18-17-31a17 17 0 0 1 34 0C17-18 5-12 0 0z" fill="#14291f" stroke="#f6eedd" stroke-width="2"/><text y="-25" text-anchor="middle" fill="#f6eedd" font-size="16" font-weight="700">${+i.date.slice(8)}</text></g></a>`).join("")}</g></svg><div class="zoom"><button data-z=".7" aria-label="Zoom in">+</button><button data-z="1.430" aria-label="Zoom out">−</button></div></div><p class="credit">Pins show the date. Drag to move, pinch or use the buttons to zoom. Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>` : `<p class="note" style="color:var(--ink)">The village map could not be loaded. Each restaurant still opens in Google Maps below.</p>`;
  return `<div class="head"><h1>Where you're eating</h1></div>${svg}<div class="plist">${ps.map(({i, p}) => `<a class="btn lite" href="${esc(gmaps(p))}" target="_blank" rel="noopener"><b>${+i.date.slice(8)}</b><span>${esc(p.name)}<br><span class="sub">${esc(p.address || "Address not added")}</span></span></a>${p.xy ? "" : hut(p) ? `<a class="btn ghost" href="#ski-${hut(p).id}">See ${esc(p.name)} on the ski map</a>` : `<button class="btn ghost" data-place="${esc(i.id)}">Put ${esc(p.name)} on the map</button>`}`).join("")}</div>`;
};
const paint = () => {
  const m = $("#map"); if (!m || !m.clientWidth) return; const vb = cam[m.dataset.m];
  const k = Math.max(vb.w / m.clientWidth, vb.h / m.clientHeight), w = k * m.clientWidth, h = k * m.clientHeight, x = vb.x + (vb.w - w) / 2, y = vb.y + (vb.h - h) / 2;
  m.setAttribute("viewBox", `${x} ${y} ${w} ${h}`); m._k = k;
  if (m.dataset.m === "ski") return skiPaint(m, k, x, y, w, h);
  const heads = []; // lean a pin sideways when its date would sit under another one
  for (const g of m.querySelectorAll("#pins g")) {
    const X = +g.dataset.x, Y = +g.dataset.y; let best;
    for (const a of [0, -45, 45, -85, 85]) {
      const t = a * Math.PI / 180, h = [X + Math.sin(t) * 31 * k, Y - Math.cos(t) * 31 * k], gap = Math.min(...heads.map(o => Math.hypot(o[0] - h[0], o[1] - h[1])), 36 * k);
      if (!best || gap > best.gap + 1e-6) best = {a, h, gap};
    }
    heads.push(best.h); g.setAttribute("transform", `translate(${X} ${Y}) scale(${k}) rotate(${best.a})`); g.lastElementChild.setAttribute("transform", `rotate(${-best.a} 0 -31)`);
  }
};
const LIM = {village: [140, 2600], ski: [140, 2600]};
// f < 1 zooms in. cx, cy: screen point that stays put.
const zoom = (f, cx, cy) => {
  const m = $("#map"); if (!m) return; const c = m.dataset.m, vb = cam[c], [lo, hi] = LIM[c], w = Math.min(hi, Math.max(lo, vb.w * f)), r = w / vb.w, b = m.getBoundingClientRect();
  const mx = vb.x + vb.w / 2 + (cx == null ? 0 : (cx - b.left - b.width / 2) * m._k), my = vb.y + vb.h / 2 + (cy == null ? 0 : (cy - b.top - b.height / 2) * m._k);
  cam[c] = {x: mx + (vb.x - mx) * r, y: my + (vb.y - my) * r, w, h: vb.h * r}; clamp(c); paint();
};
const clamp = c => { if (c !== "ski") return; const v = cam.ski; v.x = Math.min(SKI.w, Math.max(0, v.x + v.w / 2)) - v.w / 2; v.y = Math.min(SKI.h, Math.max(0, v.y + v.h / 2)) - v.h / 2; };
const bindMap = () => {
  const m = $("#map"); if (!m) return; paint();
  const pts = new Map(); let moved = 0, gap = 0, raf = 0;
  const later = () => { raf ||= requestAnimationFrame(() => { raf = 0; paint(); }); };
  m.addEventListener("pointerdown", e => { if (!pts.size) moved = 0; pts.set(e.pointerId, e); gap = 0; });
  m.addEventListener("pointermove", e => {
    const o = pts.get(e.pointerId); if (!o) return; const vb = cam[m.dataset.m];
    const dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6 && !m.hasPointerCapture(e.pointerId)) m.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, e); vb.x -= dx * m._k / pts.size; vb.y -= dy * m._k / pts.size; clamp(m.dataset.m);
    if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (gap && g) zoom(gap / g, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2); gap = g; }
    later();
  });
  for (const n of ["pointerup", "pointercancel", "pointerleave"]) m.addEventListener(n, e => { if (n === "pointerleave" && m.hasPointerCapture(e.pointerId)) return; pts.delete(e.pointerId); gap = 0; });
  m.addEventListener("click", e => {
    if (moved > 6) { moved = 0; e.preventDefault(); e.stopPropagation(); return; }
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.getScreenCTM().inverse());
    if (m.dataset.m === "ski") return skiTap(e.target.closest("[data-l],[data-c]"), q.x, q.y, m._k);
    const i = placing && items().find(x => x.id === placing); if (!i) return;
    e.preventDefault(); e.stopPropagation(); placing = null;
    save({...i, custom: {...i.custom, xy: [Math.round(q.x), Math.round(q.y)]}}); toast("Pinned " + title(i));
  }, true);
  m.addEventListener("keydown", e => { const t = e.target.closest("[data-l],[data-c]"); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); skiTap(t); } });
  m.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.12 : .89, e.clientX, e.clientY); }, {passive: false});
};

/* ski map */
const GR = {e: ["Easy", "#1769c2"], i: ["Intermediate", "#cf2a2a"], a: ["Advanced", "#1c1c1c"], f: ["Ski route", "#d99a00"]};
const SEC = {S: ["Sunnegga and Rothorn", [1480, 60, 420, 520]], G: ["Gornergrat", [1300, 500, 660, 420]], F: ["Schwarzsee and Glacier Paradise", [780, 380, 480, 1300]], C: ["Breuil-Cervinia", [150, 1150, 830, 700]], V: ["Valtournenche", [80, 1690, 680, 510]]};
const LIFTC = "#6b2f8f";
const off = new Set(); let sel = null, sector = "";
const poly = q => q.split(" ").map(a => a.split(",").map(Number));
const RUNS = SKI.runs.map(r => ({kind: "run", d: r[0], ref: r[1], name: r[2], p: poly(r[3]), s: r[3]}));
const LIFTS = SKI.lifts.map(l => ({kind: "lift", type: l[0], name: l[1], hours: l[2], p: poly(l[3]), s: l[3]}));
const AREAS = SKI.areas.map(r => ({kind: "run", d: r[0], ref: r[1], name: r[2], area: 1, p: poly(r[3]), s: r[3]}));
const path = (a, close = "") => a.map(o => "M" + o.s + close).join("");
const lunchAt = name => LUNCH.find(l => key(l.name) === key(name));
const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 1.500l2.600 5.500 6 .800-4.400 4.200 1.100 6L10 15.100 4.700 18l1.100-6L1.400 7.800l6-.800z"/></svg>';
// Few reviews pull a score toward 4.2, as if everyone started with 100 average reviews.
const weigh = l => (l.rate[0] * l.rate[1] + 420) / (l.rate[1] + 100);
const TOP = LUNCH.filter(l => l.rate && !l.u && !l.warn).sort((a, b) => weigh(b) - weigh(a)).slice(0, 10);
const rated = l => l.rate ? `<p class="rate">${STAR}<b>${l.rate[0].toFixed(1)}</b> on Tripadvisor, ${l.rate[1].toLocaleString("en-US")} reviews</p>` : "";
const mapsAt = l => `https://www.google.com/maps/search/?api=1&query=${l.ll.join("%2C")}`;
const runName = (d, ref, name) => [ref && "Piste " + ref, name].filter(Boolean).join(", ") || "Connecting piste";
const skiView = () => {
  if (!cam.ski) cam.ski = {x: 70, y: -70, w: 1920, h: 2330};
  const layer = d => { const [, c] = GR[d], rs = RUNS.filter(r => r.d === d), w = d === "f" ? 2.200 : 3; return `<g data-layer="${d}"><path d="${path(AREAS.filter(r => r.d === d), "z")}" fill="${c}" fill-opacity=".22"/><path d="${path(rs)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="${w + 2}"/><path d="${path(rs)}" fill="none" stroke="${c}" stroke-width="${w}"${d === "f" ? ' stroke-dasharray="6 4"' : ""}/></g>`; };
  const tog = (k, n, sw) => `<button class="chip" data-layer-t="${k}" aria-pressed="${!off.has(k)}">${sw}${n}</button>`;
  const line = (c, x = "") => `<svg viewBox="0 0 22 10" aria-hidden="true"><path d="M1 5h20" stroke="${c}" stroke-width="4"${x}/></svg>`;
  return `<div class="head"><h1>Ski map and lunch</h1><a class="btn ghost" href="https://www.matterhornparadise.ch/en/information/lifts-and-pistes" target="_blank" rel="noopener">Live lift status</a></div>
<div class="chips" role="group" aria-label="Go to a ski area"><button class="chip" data-sec="" aria-pressed="${!sector}">Whole area</button><button class="chip" data-sec="best" aria-pressed="${sector === "best"}">${STAR}Best lunch by reviews</button>${Object.entries(SEC).map(([k, [n]]) => `<button class="chip" data-sec="${k}" aria-pressed="${sector === k}">${n}</button>`).join("")}</div>
<div class="mapw ski"><svg id="map" data-m="ski" role="group" aria-label="Ski map of Zermatt, Breuil-Cervinia and Valtournenche"><rect x="-3000" y="-3000" width="8000" height="8500" fill="#dfe6e8"/><image href="img/ski-wide.webp" x="-2068.0" y="-1003.0" width="6045.9" height="4448.0" preserveAspectRatio="none"/><image href="${SKI.src}" width="${SKI.w}" height="${SKI.h}" preserveAspectRatio="none"/><g id="net">${["f", "e", "i", "a"].map(layer).join("")}<g data-layer="l"><path d="${path(LIFTS)}" fill="none" stroke="#fff" stroke-width="4"/><path d="${path(LIFTS)}" fill="none" stroke="${LIFTC}" stroke-width="1.800"/></g><path id="hi" fill="none" stroke="#e0ae6c" stroke-width="7" stroke-opacity=".95"/></g><g id="lab" aria-hidden="true"></g><g id="spots"></g></svg><div class="zoom"><button data-z=".6" aria-label="Zoom in">+</button><button data-z="1.667" aria-label="Zoom out">−</button></div><div id="info" aria-live="polite"></div></div>
<div class="chips" role="group" aria-label="Show on the map">${["e", "i", "a", "f"].map(d => tog(d, GR[d][0], line(GR[d][1], d === "f" ? ' stroke-dasharray="5 3"' : ""))).join("")}${tog("l", "Lifts", line(LIFTC))}${tog("r", "Lunch", '<svg viewBox="0 0 22 10" aria-hidden="true"><circle cx="11" cy="5" r="5" fill="#e0ae6c"/></svg>')}</div>
<p class="credit">Tap a piste, lift or lunch spot for details. This map can't show what is open today, and it doesn't replace the signs on the mountain. Pistes and lifts © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, December 25, 2026. Relief from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Terrain Tiles</a>. <a href="https://www.matterhornparadise.ch/en/experience/skiing/piste-map" target="_blank" rel="noopener">Official piste map</a></p>
<section class="note tips"><h2>Before you cross to Italy</h2><p>The last ascent from Zermatt for Cervinia is 14:50. To come back you need the lifts on the Italian side, so check the last connection on the <a href="https://www.matterhornparadise.ch/en/information/lifts-and-pistes" target="_blank" rel="noopener">live lift page</a> before you leave. Your ski pass must cover both sides. High lifts can close in wind or heavy snow.</p></section>
${sector === "best" ? `<h2 class="lh">Best lunch by reviews</h2><p class="why">The top 10 by Tripadvisor score, adjusted so places with only a few reviews don't jump ahead. Scores were read from search results on December 26, 2026 and can change. Places with unclear scores or unconfirmed opening aren't ranked.</p><div class="lunches">${TOP.map((l, n) => lunchCard(l, n + 1)).join("")}</div>` : Object.entries(SEC).filter(([k]) => !sector || k === sector).map(([k, [n]]) => `<h2 class="lh">${n}</h2><div class="lunches">${LUNCH.filter(l => l.sec === k).sort((a, b) => !!a.u - !!b.u).map(l => lunchCard(l)).join("")}</div>`).join("")}
<p class="credit">Lunch details come from Zermatt and Aosta Valley tourism listings and the restaurants, checked December 25, 2026. Hours can change with weather and holidays. Heights are approximate. Gandegghütte, Restaurant Z'Mutt and Käsestube Furgg are left out because they are closed during your trip.</p>`;
};
const planned = l => items().filter(i => key(title(i)) === key(l.name));
const lunchCard = (l, rank) => {
  const site = url(l.site), res = url(l.reserve), on = planned(l);
  return `<article class="card lunch" id="l-${l.id}">${l.photos ? `<div class="gwrap"><div class="gal" tabindex="0" aria-label="Photos of ${esc(l.name)}">${l.photos.map(f => `<figure><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy"><figcaption>${esc(f.credit)}</figcaption></figure>`).join("")}</div>${l.photos.length > 1 ? `<button class="nav p" data-g="-1" aria-label="Previous photo">‹</button><button class="nav n" data-g="1" aria-label="Next photo">›</button>` : ""}</div>` : ""}<div class="pad"><h3>${rank ? `<span class="rank">${rank}</span>` : ""}${esc(l.name)}</h3>${rated(l)}<p class="sub">${[`${l.alt} m`, l.cuisine].filter(Boolean).map(esc).join(" · ")}</p>
${l.u ? '<p class="warn">Opening and details not confirmed. Check before you go.</p>' : ""}${l.warn ? `<p class="warn">${esc(l.warn)}</p>` : ""}${on.length ? `<p class="on">In your plan: ${on.map(i => `<a href="#${slug(i.date)}">${dfmt(i.date, {weekday: "short", month: "short", day: "numeric"})}, ${t12(i.time)}</a>`).join("; ")}</p>` : ""}
<dl>${l.hours ? `<dt>Hours</dt><dd>${esc(l.hours)}</dd>` : ""}${l.lift ? `<dt>Nearest lift</dt><dd>${esc(l.lift)}</dd>` : ""}${l.run ? `<dt>Close to</dt><dd>${esc(runName(...l.run))} (${GR[l.run[0]][0].toLowerCase()})</dd>` : ""}${l.phone ? `<dt>Phone</dt><dd><a href="tel:${esc(l.phone.replace(/[^+\d]/g, ""))}">${esc(l.phone)}</a></dd>` : ""}${l.dishes ? `<dt>Known for</dt><dd>${esc(l.dishes.join(", "))}</dd>` : ""}${l.good ? `<dt>Guests like</dt><dd>${esc(l.good)}</dd>` : ""}${l.watch ? `<dt>Less liked</dt><dd>${esc(l.watch)}</dd>` : ""}</dl>
${l.tip ? `<p>${esc(l.tip)}</p>` : ""}${l.book ? "<p>Reservation recommended.</p>" : ""}
<div class="acts"><button class="btn" data-lunch="${l.id}">Plan this lunch</button><button class="btn line" data-show="${l.id}">Show on map</button>${res ? `<a class="btn wood" href="${esc(res)}" target="_blank" rel="noopener">Reserve</a>` : ""}${site ? `<a class="btn line" href="${esc(site)}" target="_blank" rel="noopener">Website</a>` : ""}<a class="btn line" href="${esc(mapsAt(l))}" target="_blank" rel="noopener">Google Maps</a></div></div></article>`;
};
const typeW = {Funicular: 0, Gondola: 0, "Cable car": 0, "Cog railway": 0, "Chair and gondola lift": 0};
const skiPaint = (m, k, x, y, w, h) => {
  const W = m.clientWidth, H = m.clientHeight, S = (px, py) => [(px - x) / k, (py - y) / k], inV = ([a, b]) => a > -20 && b > -20 && a < W + 20 && b < H + 20;
  const thin = k > 3 ? .62 : k > 1.500 ? .85 : 1.150;
  for (const p of m.querySelectorAll("#net path")) { p._w ??= p.getAttribute("stroke-width"); p._d ??= p.getAttribute("stroke-dasharray"); if (p._w) p.setAttribute("stroke-width", p._w * k * thin); if (p._d) p.setAttribute("stroke-dasharray", p._d.split(" ").map(v => v * k * thin).join(" ")); }
  for (const g of m.querySelectorAll("[data-layer]")) g.style.display = off.has(g.dataset.layer) ? "none" : "";
  $("#hi").setAttribute("d", sel && sel.kind !== "lunch" ? "M" + sel.s + (sel.area ? "z" : "") : "");
  // Boxes already taken on screen; anything that would overlap is left out until you zoom in.
  const boxes = [[W - 112, 0, W, 60]], free = b => !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const keepFocus = m.contains(document.activeElement) && document.activeElement.dataset.l;
  let spots = "";
  if (!off.has("r")) {
    const groups = [];
    const shown = sector === "best" ? [...new Set([...TOP, ...(sel?.l ? [sel.l] : [])])] : [...LUNCH];
    for (const l of shown.sort((a, b) => (b === sel?.l) - (a === sel?.l))) {
      const s = S(...l.xy); if (!inV(s)) continue;
      const g = l === sel?.l ? null : groups.find(g => g.at[0].l !== sel?.l && Math.hypot(g.s[0] - s[0], g.s[1] - s[1]) < 36);
      if (g) g.at.push({l, s}); else groups.push({s, at: [{l, s}]});
    }
    for (const g of groups) {
      const n = g.at.length, cx = g.at.reduce((a, o) => a + o.l.xy[0], 0) / n, cy = g.at.reduce((a, o) => a + o.l.xy[1], 0) / n, [sx, sy] = S(cx, cy), l = g.at[0].l, on = l === sel?.l;
      const ranks = sector === "best" && n > 1 ? g.at.map(o => TOP.indexOf(o.l) + 1).filter(Boolean).sort((a, b) => a - b).join(", ") : "", gw = ranks ? Math.max(15, ranks.length * 3.800 + 9) : 15;
      boxes.push(n > 1 ? [sx - gw - 1, sy - 16, sx + gw + 1, sy + 16] : [sx - 15, sy - 38, sx + 15, sy]);
      spots += n > 1 ? `<g data-c="${g.at.map(o => o.l.id).join(" ")}" role="button" tabindex="0" aria-label="${ranks ? `Lunch spots ranked ${ranks}` : `${n} lunch spots`}, zoom in" transform="translate(${cx} ${cy}) scale(${k})"><circle r="22" fill="transparent"/><rect x="${-gw}" y="-15" width="${gw * 2}" height="30" rx="15" fill="#e0ae6c" stroke="#14291f" stroke-width="2"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#14291f">${ranks || n}</text></g>`
        : `<g data-l="${l.id}" role="button" tabindex="0" aria-label="${esc(l.name)}" transform="translate(${cx} ${cy}) scale(${k * (on ? 1.200 : 1)})"><rect x="-22" y="-42" width="44" height="46" fill="transparent"/><path d="M0 0C-4-10-14-15-14-24a14 14 0 0 1 28 0C14-15 4-10 0 0z" fill="${on ? "#8a5630" : l.u ? "#e9dcc1" : "#e0ae6c"}" stroke="#14291f" stroke-width="1.800"/>${sector === "best" && TOP.includes(l) ? `<text y="-18.500" text-anchor="middle" font-size="15" font-weight="700" fill="${on ? "#fff" : "#14291f"}">${TOP.indexOf(l) + 1}</text>` : `<path d="M-4.500-31v5a2.200 2.200 0 0 0 4.400 0v-5M-2.300-31v14M4.500-17v-14c-2.500 1-3 4.500-2.500 8h2.500" fill="none" stroke="${on ? "#fff" : "#14291f"}" stroke-width="1.500" stroke-linecap="round"/>`}</g>`;
    }
  }
  $("#spots").innerHTML = spots; if (keepFocus) $(`#spots [data-l="${keepFocus}"]`)?.focus({preventScroll: true});
  let lab = "";
  const label = (px, py, t, fs, fill, o = {}) => {
    const s = S(px, py); if (!inV(s)) return; const tw = t.length * fs * .54 + 6;
    for (const at of o.dys || [0]) { const [dx, dy] = at.length ? [at[0] * (tw / 2 + 18), at[1]] : [0, at], b = [s[0] + dx - tw / 2, s[1] + dy - fs * .7, s[0] + dx + tw / 2, s[1] + dy + fs * .5]; if (b[0] < 0 || b[2] > W || b[1] < 0 || b[3] > H || !free(b)) continue; boxes.push(b); lab += `<g transform="translate(${px + dx * k} ${py + dy * k}) scale(${k})">${o.pill ? `<rect x="${-tw / 2}" y="${-fs * .75}" width="${tw}" height="${fs * 1.300}" rx="${fs * .65}" fill="${fill}" stroke="#fff" stroke-width="1"/>` : ""}<text y="${fs * .27}" text-anchor="middle" font-size="${fs}" font-weight="700" ${o.pill ? 'fill="#fff"' : `fill="${fill}" stroke="#fff" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"`}>${esc(t)}</text></g>`; return; }
  };
  for (const [p, n, px, py] of SKI.places) if (p === 1 || k < (p === 2 ? 3.600 : 2.200)) label(px, py, n, p === 1 ? 14 : 13, "#14291f", {dys: [13, -14, 28, -44, [1, 0], [-1, 0], [1, -18], [-1, -18], [1, 18], [-1, 18]]});
  if (k < 2.600 && !off.has("l")) for (const l of LIFTS) if (l.name && (k < 1.400 || l.type in typeW)) { const a = l.p[0], b = l.p.at(-1); if (Math.hypot(a[0] - b[0], a[1] - b[1]) / k > 70) label((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, l.name, 12, LIFTC, {dys: [0, 14, -14]}); }
  if (k < 2.600) for (const r of RUNS) if (r.ref && !off.has(r.d) && r.len > 30 * k) label(...r.mid, r.ref, 12, r.d === "f" ? "#8a6100" : GR[r.d][1], {pill: 1});
  $("#lab").innerHTML = lab;
  const el = $("#info"), t = sel && (sel.kind === "lunch" ? sel.l.id : sel.s); if (el._t !== t) { el._t = t; el.innerHTML = info(); }
};
for (const r of RUNS) { let L = 0; const seg = r.p.slice(1).map((b, n) => { const a = r.p[n], d = Math.hypot(b[0] - a[0], b[1] - a[1]); L += d; return d; }); let q = L / 2, n = 0; while (n < seg.length - 1 && q > seg[n]) q -= seg[n++]; const a = r.p[n], b = r.p[n + 1] || a, t = seg[n] ? q / seg[n] : 0; r.len = L; r.mid = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
const info = () => {
  if (!sel) return "";
  const x = '<button class="x" data-unsel aria-label="Close">×</button>';
  if (sel.kind === "lunch") { const l = sel.l; return `${x}${l.photos ? `<img class="th" src="${esc(l.photos[0].src)}" alt="${esc(l.photos[0].alt)}">` : ""}<h3>${esc(l.name)}</h3>${rated(l)}<p>${[`${l.alt} m`, l.cuisine].filter(Boolean).map(esc).join(" · ")}</p>${l.u ? "<p>Opening not confirmed.</p>" : l.hours ? `<p>${esc(l.hours)}</p>` : ""}<div class="row"><button class="btn" data-lunch="${l.id}">Plan this lunch</button><button class="btn line" data-more="${l.id}">Details</button></div>`; }
  if (sel.kind === "lift") { const h = sel.hours; return `${x}<h3>${esc(sel.name || sel.type)}</h3><p>${esc(sel.type)}</p><p>${h === 0 ? "Not scheduled to run between November 28 and January 29." : h ? `Timetable: first ${h[0]}, last ascent ${h[1]}${h[2] ? `, last descent ${h[2]}` : ""}` : sel.type === "Cog railway" ? 'Times are at <a href="https://www.gornergratbahn.ch/" target="_blank" rel="noopener">gornergratbahn.ch</a>.' : "Hours not listed here. Check the live lift page."}</p>`; }
  return `${x}<h3>${esc(runName(sel.d, sel.ref, sel.name))}</h3><p><span class="dot" style="background:${GR[sel.d][1]}"></span>${GR[sel.d][0]}${sel.d === "f" ? ". Marked route that isn't groomed. Go only when it is open." : ""}</p>`;
};
const segD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)) : 0; return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
const inside = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const focusBox = (x, y, w, h) => { cam.ski = {x, y, w, h}; clamp("ski"); paint(); };
const showLunch = (l, near = 700) => { sel = {kind: "lunch", l}; const w = Math.min(cam.ski?.w ?? near, near); focusBox(l.xy[0] - w / 2, l.xy[1] - w / 2, w, w); };
const skiTap = (t, x, y, k) => {
  if (t?.dataset.l) { sel = {kind: "lunch", l: LUNCH.find(l => l.id === t.dataset.l)}; return paint(); }
  if (t) { const ls = t.dataset.c.split(" ").map(i => LUNCH.find(l => l.id === i).xy), xs = ls.map(p => p[0]), ys = ls.map(p => p[1]), a = Math.min(...xs), b = Math.min(...ys), w = Math.max(Math.max(...xs) - a, Math.max(...ys) - b, 40), p = w * .45; return focusBox(a - p, b - p, w + 2 * p, w + 2 * p); }
  let best = null, bd = 16 * k;
  for (const o of [...LIFTS, ...RUNS]) if (!off.has(o.kind === "lift" ? "l" : o.d)) for (let n = 1; n < o.p.length; n++) { const d = segD(x, y, o.p[n - 1], o.p[n]); if (d < bd) { bd = d; best = o; } }
  sel = best || AREAS.find(o => !off.has(o.d) && inside(x, y, o.p)) || null; paint();
};

let last = "";
const draw = () => {
  const h = location.hash.slice(1) || "plan", d = DAYS.find(x => slug(x) === h), v = h === "map" ? "map" : /^ski(-|$)/.test(h) ? "ski" : d ? "day" : "plan";
  const same = last === h, spot = v === "ski" && !same && LUNCH.find(l => "ski-" + l.id === h), y = scrollY, gx = same ? [...document.querySelectorAll(".gal")].map(g => g.scrollLeft) : [];
  $("#top").hidden = v !== "plan";
  $("#main").innerHTML = v === "map" ? mapView() : v === "ski" ? skiView() : d ? dayView(d) : plan();
  document.querySelectorAll("#tabs [data-t]").forEach(a => a.dataset.t === (v === "day" ? "plan" : v) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (v === "map" || v === "ski") bindMap(); if (spot) showLunch(spot);
  if (same) { scrollTo({top: y, behavior: "instant"}); document.querySelectorAll(".gal").forEach((g, n) => g.scrollTo({left: gx[n] || 0, behavior: "instant"})); } else scrollTo({top: 0, behavior: "instant"});
  last = h; tick(true);
};
let nextKey = "";
const tick = force => {
  const n = items().find(i => i.time && at(i) > Date.now()), el = $("#next");
  if (!n) { el.innerHTML = "<h2>That was the last table</h2><p>No more reservations coming up.</p>"; nextKey = ""; return; }
  const s = Math.floor((at(n) - Date.now()) / 1000), key = n.id + title(n) + n.time + n.date;
  if (force || key !== nextKey) { el.innerHTML = `<p class="sub">Next reservation</p><h2>${esc(title(n))}</h2><div id="clock" role="timer">${["days", "hours", "min", "sec"].map(u => `<div><b></b><span>${u}</span></div>`).join("")}</div><p class="sub" style="margin-top:8px">${long(n.date)}, ${t12(n.time)} Zermatt time</p>`; nextKey = key; }
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  el.querySelectorAll("b").forEach((b, k) => b.textContent = v[k]);
};

/* editing */
const F = [["name", "Restaurant or plan", "text", 1], ["address", "Address"], ["phone", "Phone", "tel"], ["site", "Website", "url"], ["menuUrl", "Menu link", "url"], ["cuisine", "Cuisine"], ["price", "Price range"], ["dress", "Dress code"]];
const readForm = () => { const o = {}; document.querySelectorAll("#dlg [id^=f-]").forEach(e => o[e.id.slice(2)] = e.value.trim()); return o; };
const editor = (id, date, vals, rid) => {
  const i = items().find(x => x.id === id), p = i ? placeOf(i, rid) : {}, dlg = $("#dlg");
  const v = vals || {date: i?.date || date, time: i ? i.time || "" : "19:00", who: i?.who || "", notes: i?.notes || "", ...Object.fromEntries(F.map(([k]) => [k, k === "menuUrl" ? p.menuUrl ?? p.menu?.url ?? "" : p[k] || ""]))};
  const inp = ([k, l, t = "text", req]) => `<label${["cuisine", "price"].includes(k) ? ' class="h"' : ""}>${l}<input id="f-${k}" type="${t}" value="${esc(v[k])}"${req ? " required" : ""}${t === "url" ? ' placeholder="https://"' : ""}></label>`;
  dlg.innerHTML = `<h2 id="dh">${i ? "Edit reservation" : "Add a plan"}</h2><form id="form"><label class="h">Day<select id="f-date">${DAYS.map(d => `<option value="${d}"${d === v.date ? " selected" : ""}>${dfmt(d, {weekday: "short", month: "short", day: "numeric"})}</option>`).join("")}</select></label><label class="h">Time<input id="f-time" type="time" value="${esc(v.time)}"></label>${i?.options ? "<p>Day, time, guests and notes apply to both options.</p>" : ""}${inp(F[0]) + `<button type="button" class="btn line" id="look"${sampler ? "" : " hidden"}>Look up details online</button>`}
<label>Who is coming<input id="f-who" value="${esc(v.who)}"></label><label>Notes, such as dietary needs<textarea id="f-notes" rows="3">${esc(v.notes)}</textarea></label>${F.slice(1).map(inp).join("")}<div class="row"><button class="btn">Save</button><button type="button" class="btn line" data-close>Cancel</button></div></form>`;
  draft = {id, date, rid}; if (!dlg.open) dlg.showModal();
  $("#form").onsubmit = e => {
    e.preventDefault(); const f = readForm();
    const o = {...(i || {id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)}), date: f.date, time: f.time, who: f.who, notes: f.notes};
    const known = i ? null : Object.keys(PLACES).find(k => same(f.name, PLACES[k])); if (known) o.rid = known;
    const base = PLACES[rid || o.rid], keep = same(f.name, base), was = i ? same(p.name, base) : false, c = {};
    for (const [k] of F) {
      const b = k === "menuUrl" ? base?.menu?.url || "" : base?.[k] || "";
      if (!keep) c[k] = was && k !== "name" && f[k] === b ? "" : f[k]; // drop the old restaurant's facts
      else if (f[k] !== b && (f[k] || was)) c[k] = f[k];
    }
    if (keep && "menuUrl" in c) c.menu = {url: c.menuUrl, found: !!c.menuUrl};
    const pin = (rid ? i.opt?.[rid] : i?.custom)?.xy; if (pin && f.address === (p.address || "")) c.xy = pin;
    if (rid) o.opt = {...o.opt, [rid]: c}; else o.custom = c;
    close(); save(o); location.hash = slug(o.date);
    const hut = lunchAt(f.name); toast(hut?.shut === new Date(o.date + "T12:00:00Z").getUTCDay() ? `Saved, but ${hut.name} is listed as closed on ${dfmt(o.date, {weekday: "long"})}s. Pick another day or call first.` : "Saved");
  };
  $("#look")?.addEventListener("click", async e => {
    const b = e.target, name = $("#f-name").value.trim(); if (!name) return toast("Type the restaurant name first");
    b.disabled = true; b.textContent = "Looking it up…";
    try {
      const r = await sampler.json(`Find the restaurant "${name}" in Zermatt, Switzerland, using web search. Reply only with JSON: {"address":"","phone":"","site":"","menuUrl":"","cuisine":"","price":"","dress":""}. Use an empty string for anything you cannot confirm from a search result. URLs must be real https links you saw.`, {webSearch: true, modelTier: "default"});
      if (!document.contains(b)) return; let n = 0;
      for (const k of ["address", "phone", "site", "menuUrl", "cuisine", "price", "dress"]) { const el = $("#f-" + k); if (typeof r?.[k] === "string" && r[k] && !el.value) { el.value = r[k]; n++; } }
      toast(n ? "Filled in what was found. Check it before saving." : "Nothing reliable found. You can fill it in by hand.");
    } catch { toast("The lookup didn't work. You can fill it in by hand."); }
    b.disabled = false; b.textContent = "Look up details online";
  });
};
const close = () => { draft = null; $("#dlg").close(); };
$("#dlg").addEventListener("close", () => draft = null);
$("#dlg").addEventListener("input", () => self.claude?.hot?.snapshot?.(() => draft ? {draft, vals: readForm()} : {}));

if (linked) toast("Loaded the shared plan", Object.keys(linked).length ? "Undo" : "", () => { mem = linked; keep(); draw(); });

/* sharing */
const lib = () => self.jspdf ? Promise.resolve() : new Promise((ok, no) => document.head.append(Object.assign(document.createElement("script"), {src: "jspdf.umd.min.js", onload: ok, onerror: no})));
const latin = s => String(s ?? "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—−]/g, "-").replace(/[^\x20-\xff\n€]/g, c => ({Ł: "L", ł: "l", Đ: "D", đ: "d", ı: "i", œ: "oe", Œ: "OE"})[c] ?? c.normalize("NFD").replace(/[^\x20-\x7e]/g, ""));
const jpeg = async src => { const b = await (await fetch(src)).blob(), bm = await createImageBitmap(b), c = document.createElement("canvas"), s = Math.max(480 / bm.width, 320 / bm.height); c.width = 480; c.height = 320; c.getContext("2d").drawImage(bm, (480 - bm.width * s) / 2, (320 - bm.height * s) / 2, bm.width * s, bm.height * s); return c.toDataURL("image/jpeg", .82); };
const makePdf = async () => {
  await lib(); const D = new self.jspdf.jsPDF({unit: "pt", format: "a4"}), L = 48, R = 547; let y = 0;
  const page = need => { if (y + need > 795) { D.addPage(); y = 54; } };
  const text = (s, o = {}) => { D.setFont(o.f || "helvetica", o.b ? "bold" : "normal").setFontSize(o.s || 10).setTextColor(o.c || "#1f2a22"); for (const l of D.splitTextToSize(latin(s), o.w || R - L)) { page(14); D.text(l, o.x || L, y); y += (o.s || 10) * 1.38; } };
  const link = (l, u) => { if (!u) return; page(14); D.setFont("helvetica", "normal").setFontSize(10).setTextColor("#8a5630"); D.textWithLink(l, L, y, {url: u}); y += 14; };
  D.setFillColor("#14291f").rect(0, 0, 595, 112, "F"); y = 60; text("Zermatt", {f: "times", b: 1, s: 34, c: "#f6eedd"}); y = 86; text("Family itinerary, December 26, 2026 to January 1, 2027", {s: 12, c: "#f6eedd"}); y = 146;
  for (const d of DAYS) {
    page(150); D.setDrawColor("#8a5630").setLineWidth(1.2).line(L, y - 16, R, y - 16); y += 4; text(long(d), {f: "times", b: 1, s: 19}); const its = items().filter(i => i.date === d);
    if (!its.length) text("No plan yet", {c: "#566055"});
    for (const i of its) for (const p of i.options && !i.pick ? opts(i) : [chosen(i)]) {
      page(130); const top = y; let pic = false;
      if (p.photos?.[0]) try { D.addImage(await jpeg(p.photos[0].src), "JPEG", R - 132, top - 10, 132, 88); pic = true; } catch {}
      const w = pic ? R - L - 146 : R - L, start = D.getNumberOfPages();
      text(`${t12(i.time)}  ${p.name}${i.options && !i.pick ? " (option)" : ""}`, {f: "times", b: 1, s: 15, w});
      text([p.cuisine, p.price].filter(Boolean).join(", "), {c: "#566055", w}); if (p.address) text(p.address, {w}); if (p.phone) text(p.phone, {w}); if (p.dress) text("Dress code: " + p.dress, {w});
      if (i.who) text("Coming: " + i.who, {w}); if (i.notes) text("Notes: " + i.notes, {w});
      if (pic && D.getNumberOfPages() === start) y = Math.max(y, top + 92);
      if (p.dishes?.length) text("Dishes: " + p.dishes.map(x => x[0]).join("; "));
      link("Google Maps", gmaps(p)); link("Website", url(p.site)); const m = url(p.menu?.url || p.menuUrl); link(p.menu && !p.menu.found ? "Menu not found, best available link" : "Menu", m); y += 12;
    }
    y += 16;
  }
  return D;
};
const shareLink = () => { const b = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({...mem, ...pending})))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); return location.href.split("#")[0] + "#t-" + b; };
const HOME = "https://claude.ai/artifact/HQTuqrEmBWbWEU7BpE2iy4";
const shareSheet = () => {
  const dlg = $("#dlg"), hosted = !!self.claude;
  dlg.innerHTML = `<h2 id="dh">Share the trip</h2><div class="stack">${hosted ? `<button class="btn wood" id="shareAll" hidden>Share the whole planner</button><p id="who">Shares everything as it works here: the plan, both maps, menus and notes.</p><button class="btn line" id="copyApp">Copy the planner link</button><p>The link opens only for people you have given access to. Anyone you invite as an editor can change the plan.</p>` : `<button class="btn" id="copy">Copy the family link</button><p>The link includes today's plan and notes. Send it again after you make changes.</p><textarea id="linkbox" readonly rows="3" aria-label="Family link">${esc(shareLink())}</textarea>`}<button class="btn line" id="pdf">Download the PDF</button><button class="btn line" data-close>Close</button></div>`;
  dlg.showModal();
  if (hosted) {
    $("#copyApp").onclick = async () => { try { await navigator.clipboard.writeText(HOME); toast("Planner link copied"); } catch { dlg.querySelector("#copyApp").outerHTML = `<input readonly aria-label="Planner link" value="${HOME}">`; } };
    claude.use("ui").then(async ui => {
      const b = $("#shareAll"); if (!ui || !b) return; let st = null;
      const c = await ui.share({at: b, change(x) { st = x; b.hidden = !x; if (!x) return; b.disabled = !!x.disabled; const w = $("#who"); if (w && x.access) w.textContent = x.access === "owner" ? "Only you can open it now. Press Share the whole planner and choose who gets access." : x.description || w.textContent; }});
      b.onclick = () => c.set({open: !st?.open}).catch(() => {}); dlg.addEventListener("close", () => c.release(), {once: true});
    }).catch(() => {});
  }
  $("#pdf").onclick = async e => {
    const b = e.target; b.disabled = true; b.textContent = "Making the PDF…";
    try { const D = await makePdf(), fn = "zermatt-itinerary.pdf"; if (hosted) { if (!dl) throw 0; await dl.save({filename: fn, data: D.output("blob")}); } else D.save(fn); } catch { toast(hosted && !dl ? "Downloads aren't available in this view. Open the planner on claude.ai." : "The PDF wasn't saved. Try again."); }
    b.disabled = false; b.textContent = "Download the PDF";
  };
  const c = $("#copy"); if (c) c.onclick = async () => { try { await navigator.clipboard.writeText($("#linkbox").value); toast("Link copied"); } catch { $("#linkbox").select(); toast("Press copy to copy the selected link"); } };
};

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const s = b.dataset;
  if (b.id === "shareTab" || b.id === "shareTop") shareSheet();
  else if ("close" in s) close();
  else if ("unit" in s) { unitF = !unitF; keep(); draw(); }
  else if (s.add) editor(null, s.add);
  else if (s.lunch) { const l = LUNCH.find(x => x.id === s.lunch), today = new Date().toLocaleDateString("en-CA", {timeZone: "Europe/Zurich"}), date = DAYS.includes(today) && today > DAYS[0] ? today : DAYS[1]; editor(null, date, {date, time: "12:30", who: "", notes: "", name: l.name, address: `On the mountain, ${l.alt} m, ${l.sec === "C" ? "Breuil-Cervinia" : l.sec === "V" ? "Valtournenche" : "Zermatt"}`, phone: l.phone || "", site: l.site || "", menuUrl: "", cuisine: l.cuisine || "", price: "", dress: ""}); }
  else if (s.show) { showLunch(LUNCH.find(x => x.id === s.show)); $("#map").scrollIntoView({block: "center"}); }
  else if (s.more) $("#l-" + s.more)?.scrollIntoView({block: "start"});
  else if ("unsel" in s) { sel = null; paint(); }
  else if ("sec" in s) { sector = s.sec; sel = null; if (SEC[sector]) { const [x, y, w, h] = SEC[sector][1]; cam.ski = {x, y, w, h}; } else cam.ski = null; const cx = b.parentElement.scrollLeft; draw(); $(".chips").scrollLeft = cx; $(`[data-sec="${sector}"]`).focus({preventScroll: true}); }
  else if (s.layerT) { const k = s.layerT; off.has(k) ? off.delete(k) : off.add(k); b.setAttribute("aria-pressed", !off.has(k)); if (sel && off.has(sel.kind === "lunch" ? "r" : sel.kind === "lift" ? "l" : sel.d)) sel = null; paint(); }
  else if (s.edit) { const [id, rid] = s.edit.split("|"); editor(id, null, null, rid); }
  else if (s.place) { placing = s.place; $("#map").scrollIntoView({block: "center"}); toast("Tap the map where it is"); }
  else if (s.z) zoom(+s.z);
  else if (s.g) { const g = b.parentElement.querySelector(".gal"); g.scrollBy({left: s.g * g.clientWidth}); }
  else if (s.pick) { const [id, r] = s.pick.split("|"), i = items().find(x => x.id === id); save({...i, pick: r || null}); toast(r ? placeOf(i, r).name + " it is" : "Both options are back"); }
  else if (s.restore) save({...(pending[s.restore] || mem[s.restore]), deleted: false});
  else if (s.del) { const i = items().find(x => x.id === s.del); save({...i, deleted: true}); toast("Deleted " + title(i), "Undo", () => save({...i, deleted: false})); }
});
document.addEventListener("keydown", e => { if (e.target.matches?.(".gal") && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); e.target.scrollBy({left: (e.key === "ArrowLeft" ? -1 : 1) * e.target.clientWidth}); } });
addEventListener("hashchange", draw); addEventListener("resize", paint); addEventListener("online", () => { flush(); loadWeather(); });
draw(); setInterval(tick, 1000); loadWeather();
for (const p of Object.values(PLACES)) for (const f of p.photos || []) new Image().src = f.src; // so photos survive losing signal
const boot = d => { if (d?.draft) editor(d.draft.id, d.draft.date, d.vals, d.draft.rid); };
if (self.claude?.hot?.ready) self.claude.hot.ready(boot);
if (self.claude?.use) {
  claude.use("downloads").then(x => dl = x); claude.use("sample").then(async x => { try { if (x && (await x.limits()).webSearch) { sampler = x; const l = $("#look"); if (l) l.hidden = false; } } catch {} });
  claude.use("db").then(x => { if (!x) return; db = x; db.collection("plan").onSnapshot(s => { if (s.metadata?.fromCache && !s.docs.length) return; mem = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); keep(); draw(); }, () => {}); db.doc("meta/weather").onSnapshot(s => { const w = s.exists && s.data(); if (w?.days && (!wx.data || w.asOf > wx.data.asOf)) { wx.data = w; draw(); } }, () => {}); flush(); });
} else if ("serviceWorker" in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
}
