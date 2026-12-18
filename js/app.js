/* The Mystery Jar – app logic. Everything is stored on this device (localStorage). */
{
const $ = id => document.getElementById(id);
const KEY = "mysteryJar.v2", OLD_FAVS = "mysteryJar.favs.v1";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // local date
const DAY = 864e5;

/* ---------- saved state ---------- */
const DEF = { lang: null, theme: "auto", sound: false, area: "any", homeArea: "any", wx: "live", cat: "all",
  mood: "", budget: "", time: "", comp: "", io: "", at: "", cp: "together", tipOff: false };
let S = { prefs: { ...DEF }, favs: [], hist: [], skips: {}, xp: 0, daily: {}, dailyCount: 0, ach: {}, seen: [], qi: 0, ci: 0 };
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || "null");
  if (raw) { S = { ...S, ...raw, prefs: { ...DEF, ...(raw.prefs || {}) } }; }
  else {
    const old = JSON.parse(localStorage.getItem(OLD_FAVS) || "[]"); // favourites from version 1 are kept
    if (Array.isArray(old) && old.length) S.favs = old.map(f => ({ legacy: 1, c: f.c, t: f.t, d: f.d, at: f.at || Date.now() }));
  }
} catch (e) {}
if (!S.liveSet) { if (S.prefs.wx === "auto") S.prefs.wx = "live"; S.liveSet = 1; } // phase 2: live weather becomes the default once
if (!S.prefs.lang) S.prefs.lang = (navigator.language || "").slice(0, 2) === "ar" ? "ar" : "en";
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const P = S.prefs;

/* ---------- activities ---------- */
const counter = {};
const A = ACTS.map(r => {
  const [c, m, b, t, w, io, f, p, et, ed, at, ad] = r;
  counter[c] = (counter[c] || 0) + 1;
  return { id: `${c}-${counter[c]}`, c, m, b, t, w, io: io[0], at: io[1], f, p, en: [et, ed], ar: [at, ad] };
});
const byId = Object.fromEntries(A.map(a => [a.id, a]));
const LEGACY_COL = { chill: CATS.relax.col, adventure: CATS.adv.col, together: CATS.couple.col, random: CATS.free.col };

/* ---------- language ---------- */
const tr = () => T[P.lang];
const L = a => a[P.lang];
const catName = (c, short) => CATS[c] ? (short ? CATS[c].short[P.lang] : CATS[c][P.lang]) : tr().classic;
const placeName = p => !p ? "" : p[0] === "@" ? AREAS[p.slice(1)][P.lang] : PLACES[p][P.lang === "ar" ? 1 : 0];
const placeQuery = p => p[0] === "@" ? `${AREAS[p.slice(1)].en}, Bahrain` : `${PLACES[p][0]}, Bahrain`;

/* ---------- weather & season ---------- */
const month = () => new Date().getMonth() + 1;
const coolSeason = () => [11, 12, 1, 2, 3].includes(month());
const seasonWx = () => month() >= 5 && month() <= 10 ? "hot" : "pleasant";
/* Live weather: free Open-Meteo data for Manama (fixed point; the phone's location is never used, no key needed) */
const LIVE_URL = "https://api.open-meteo.com/v1/forecast?latitude=26.2285&longitude=50.586&current=temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FBahrain";
const FRESH = 30 * 60e3, USABLE = 6 * 3600e3;
let liveState = "idle";
const liveOk = () => S.live && Date.now() - S.live.at < USABLE;
function classify(c) {
  const code = c.weather_code, t = c.temperature_2m, f = c.apparent_temperature;
  if (c.precipitation >= 0.1 || (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
  if (c.wind_speed_10m >= 40) return "dust";
  if (f >= 42 || t >= 40) return "extreme";
  if (f >= 33 || t >= 32) return "hot";
  return "pleasant";
}
async function fetchLive(force) {
  if (P.wx !== "live" || liveState === "loading") return;
  if (!force && S.live && Date.now() - S.live.at < FRESH) return;
  liveState = "loading";
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(LIVE_URL, { signal: ctl.signal, cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const c = (await r.json()).current;
    if (typeof c?.temperature_2m !== "number") throw new Error("bad data");
    S.live = { at: Date.now(), t: c.temperature_2m, f: c.apparent_temperature, cls: classify(c) };
    liveState = "ok"; save();
  } catch (e) { liveState = "fail"; }
  clearTimeout(timer);
  renderTools(); renderJar(); if ($("sheet").classList.contains("on")) renderSheet();
}
const wxNow = () => P.wx === "live" ? (liveOk() ? S.live.cls : seasonWx()) : P.wx === "auto" ? seasonWx() : P.wx;
const indoorOnly = w => w === "extreme" || w === "rain" || w === "dust";

/* ---------- matching ---------- */
const inArea = (a, area) => a.p && (a.p === "@" + area || (PLACES[a.p] && PLACES[a.p][2].includes(area)));
function fits(a, o) {
  const cat = o.cat;
  if (cat !== "all" && a.c !== cat) return false;
  if (cat === "all" && a.c === "ld") return false;              // long-distance ideas live in their own category
  if (o.mood && !a.m.includes(o.mood)) return false;
  if (o.budget !== "" && +o.budget < 4 && a.b > +o.budget) return false;
  if (o.time !== "" && a.t > +o.time) return false;
  if (o.comp && !a.w.includes(o.comp) && !(o.comp === "p" && a.c === "ld")) return false;
  if (o.io === "i" && a.io === "o") return false;
  if (o.io === "o" && a.io === "i") return false;
  if (o.at === "h" && a.at === "o") return false;
  if (o.at === "o" && a.at === "h") return false;
  if (a.f.includes("S") && !coolSeason()) return false;
  if (a.f.includes("D") && month() !== 12) return false;
  const w = wxNow();
  if (indoorOnly(w) && (a.io === "o" || a.f.includes("w"))) return false;
  if (w === "hot" && a.io === "o" && !/[~w]/.test(a.f)) return false;
  if (o.area && o.area !== "any" && a.p && !inArea(a, o.area)) return false;
  return true;
}
const opts = over => ({ cat: P.cat, mood: P.mood, budget: P.budget, time: P.time, comp: P.comp, io: P.io, at: P.at, area: P.area, ...over });
/* Never an empty jar: if nothing fits exactly, ignore as few choices as possible, least important first.
   Weather and season rules are never ignored. Budget is ignored only when nothing else works. */
const RELAX = [["area", 1], ["mood", 2], ["io", 3], ["at", 3], ["comp", 4], ["time", 5], ["cat", 6], ["budget", 20]];
const isSet = (o, k) => k === "cat" ? o.cat !== "all" : k === "area" ? o.area !== "any" : o[k] !== "" && o[k] !== undefined;
const clearKey = (o, k) => { o[k] = k === "cat" ? "all" : k === "area" ? "any" : ""; };
function pool(over, keep = []) {
  const o = opts(over);
  const exact = A.filter(a => fits(a, o));
  if (exact.length) return { list: exact, relaxed: [], o };
  const groups = RELAX.filter(([k]) => isSet(o, k) && !keep.includes(k));
  const subsets = [];
  for (let m = 1; m < (1 << groups.length); m++) {
    let cost = 0; const ks = [];
    groups.forEach(([k, c], i) => { if (m & (1 << i)) { cost += c; ks.push(k); } });
    subsets.push([cost, ks]);
  }
  subsets.sort((x, y) => x[0] - y[0] || x[1].length - y[1].length);
  for (const [, ks] of subsets) {
    const q = { ...o, softMood: o.mood, softArea: o.area };
    ks.forEach(k => clearKey(q, k));
    const list = A.filter(a => fits(a, q));
    if (list.length) return { list, relaxed: ks, o: q };
  }
  return { list: [], relaxed: [], o };
}
const relaxNames = ks => {
  const t = tr(), lab = { area: t.area, mood: t.mood, io: t.setting, at: t.where, comp: t.company, time: t.time, cat: t.cat, budget: t.budget };
  return ks.map(k => lab[k]).join(P.lang === "ar" ? "، " : ", ");
};

/* ---------- personalisation (rule-based, on device) ---------- */
const doneCount = id => S.hist.filter(h => h.id === id).length;
const doneRecently = id => S.hist.some(h => h.id === id && Date.now() - h.at < 14 * DAY);
const isFav = id => S.favs.some(f => f.id === id);
function affinity() {
  const s = {}; let max = 0;
  S.favs.forEach(f => { if (f.id && byId[f.id]) s[byId[f.id].c] = (s[byId[f.id].c] || 0) + 2; });
  S.hist.forEach(h => { if (byId[h.id]) s[byId[h.id].c] = (s[byId[h.id].c] || 0) + 1; });
  Object.values(s).forEach(v => max = Math.max(max, v));
  const out = {}; Object.keys(s).forEach(k => out[k] = max >= 2 ? s[k] / max : 0);
  return out;
}
function weigh(a, o, aff) {
  let w = 1;
  const mood = o.mood || o.softMood, area = o.area !== "any" ? o.area : (o.softArea || "any");
  if (mood && a.m.includes(mood)) w *= 2;
  if (area !== "any" && inArea(a, area)) w *= 3;
  w *= 1 + (aff[a.c] || 0) * 1.5;
  if (isFav(a.id)) w *= 1.3;
  w *= Math.pow(0.35, S.skips[a.id] || 0);
  if (S.seen.includes(a.id)) w *= 0.1;
  if (!doneCount(a.id)) w *= 1.2;
  return w;
}
function choose(list, o) {
  const fresh = list.filter(a => !doneRecently(a.id));
  const use = fresh.length ? fresh : list;
  const aff = affinity();
  const ws = use.map(a => weigh(a, o, aff));
  let r = Math.random() * ws.reduce((x, y) => x + y, 0);
  for (let i = 0; i < use.length; i++) { r -= ws[i]; if (r <= 0) return use[i]; }
  return use[use.length - 1];
}
function reasons(a, o) {
  const t = tr(), out = [], aff = affinity();
  const mood = o.mood || o.softMood, area = o.area && o.area !== "any" ? o.area : (o.softArea || "any");
  if (mood && a.m.includes(mood)) out.push(t.whyMood(t.moods[mood]));
  if (area !== "any" && inArea(a, area)) out.push(t.whyArea(AREAS[area][P.lang]));
  if ((aff[a.c] || 0) >= 0.6) out.push(t.whyLike(catName(a.c)));
  if (!doneCount(a.id) && out.length < 2) out.push(t.whyFresh);
  return out.slice(0, 3);
}

/* ---------- daily challenge (same for everyone on a given day) ---------- */
const today = () => ymd(new Date());
function dailyAct() {
  const c = A.filter(a => a.t <= 60 && a.b <= 1 && a.c !== "ld" && !a.p && !/[SD]/.test(a.f) && a.io !== "o");
  let h = 0; for (const ch of today()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return c[h % c.length];
}
const dailyDone = () => S.daily.date === today() && S.daily.done;

/* ---------- XP, levels, streaks, achievements ---------- */
const level = xp => Math.floor(Math.sqrt(xp / 40)) + 1;
const xpFor = l => (l - 1) * (l - 1) * 40;
function streak() {
  const days = new Set(S.hist.map(h => ymd(new Date(h.at))));
  let d = new Date(); if (!days.has(ymd(d))) d = new Date(Date.now() - DAY);
  let n = 0; while (days.has(ymd(d))) { n++; d = new Date(d.getTime() - DAY); }
  return n;
}
const doneCats = () => new Set(S.hist.map(h => byId[h.id] && byId[h.id].c).filter(Boolean));
const ACH = {
  first: () => S.hist.length >= 1, five: () => S.hist.length >= 5, twentyfive: () => S.hist.length >= 25, fifty: () => S.hist.length >= 50,
  streak3: () => streak() >= 3, streak7: () => streak() >= 7, variety: () => doneCats().size >= 6, allcats: () => doneCats().size >= 12,
  heritage: () => new Set(S.hist.filter(h => byId[h.id] && byId[h.id].p && byId[h.id].p[0] !== "@").map(h => byId[h.id].p)).size >= 3,
  fav5: () => S.favs.length >= 5, daily5: () => S.dailyCount >= 5, ld3: () => S.hist.filter(h => byId[h.id] && byId[h.id].c === "ld").length >= 3
};
function checkAch() {
  const got = [];
  for (const k in ACH) if (!S.ach[k] && ACH[k]()) { S.ach[k] = Date.now(); got.push(k); }
  return got;
}

/* ---------- sound (made in code, off by default) ---------- */
let ac;
function tone(freq, dur, type = "sine", vol = .12, when = 0) {
  if (!P.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + dur);
  } catch (e) {}
}
const sRattle = () => { for (let i = 0; i < 7; i++) tone(500 + Math.random() * 900, .05, "triangle", .06, i * .08); };
const sReveal = () => { tone(660, .25, "sine", .1); tone(990, .35, "sine", .08, .12); };
const sDone = () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, .25, "sine", .09, i * .09)); };

/* ---------- toast ---------- */
let toastT;
function toast(msg, gold) {
  const t = $("toast"); t.textContent = msg; t.classList.toggle("gold", !!gold); t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200);
}
const queue = []; let qBusy = false;
function toastQ(msg, gold) { queue.push([msg, gold]); if (!qBusy) next(); function next() { const m = queue.shift(); if (!m) { qBusy = false; return; } qBusy = true; toast(m[0], m[1]); setTimeout(next, 2400); } }

/* ---------- jar notes ---------- */
const NOTES = 30;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const darken = hex => { const n = parseInt(hex.slice(1), 16); const f = v => Math.round(v * .72); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
(function buildNotes() {
  let h = "";
  for (let i = 0; i < NOTES; i++) {
    const row = Math.floor(i / 5), x = 78 + (i % 5) * 36 + rnd() * 14 - 7, y = 322 - row * 34 - rnd() * 10, r = Math.round(rnd() * 80 - 40);
    h += `<g class="note" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})"><g style="--d:${(3 + rnd() * 3).toFixed(2)}s;--dl:-${(rnd() * 4).toFixed(2)}s"><rect x="-19" y="-13" width="38" height="26" rx="3"/><path d="M19 -13 L7 -13 L19 -1 Z"/><path class="ln" d="M-12 -3 H6 M-12 4 H10" stroke-width="2" stroke-linecap="round" fill="none" opacity=".55"/></g></g>`;
  }
  $("notes").innerHTML = h;
})();
function paintNotes(list) {
  const notes = [...document.querySelectorAll(".note")];
  $("notes").classList.toggle("empty", !list.length);
  const cats = list.length ? list.map(a => a.c) : Object.keys(CATS);
  notes.forEach((n, i) => {
    const col = CATS[cats[(i * 7) % cats.length]].col, dk = darken(col);
    n.querySelector("rect").setAttribute("fill", col);
    n.querySelector("path").setAttribute("fill", dk);
    n.querySelector(".ln").setAttribute("stroke", dk);
  });
}

/* ---------- rendering ---------- */
function applyLang() {
  const t = tr(), root = document.documentElement;
  root.lang = P.lang; root.dir = P.lang === "ar" ? "rtl" : "ltr";
  document.title = t.appName;
  document.querySelectorAll("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (typeof v === "string") el.textContent = v; });
  $("jarLabel").textContent = t.jarLabel;
  $("langBtn").textContent = P.lang === "ar" ? "EN" : "ع";
  $("langBtn").lang = P.lang === "ar" ? "en" : "ar";
  $("langBtn").setAttribute("aria-label", P.lang === "ar" ? "English" : "العربية");
  $("soundBtn").setAttribute("aria-label", t.sound);
  $("filterBtn").setAttribute("aria-label", t.filters);
  renderAll();
}
function applyTheme() {
  const r = document.documentElement;
  if (P.theme === "auto") delete r.dataset.mode; else r.dataset.mode = P.theme;
  const dark = P.theme === "dark" || (P.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#170828" : "#f7f1ff";
}
const press = (el, on) => el && el.setAttribute("aria-pressed", on ? "true" : "false");

function renderCats() {
  const t = tr();
  $("cats").innerHTML = [["all", t.all, "#f0c45a"], ...Object.keys(CATS).map(k => [k, catName(k, true), CATS[k].col])]
    .map(([k, n, c]) => `<button type="button" class="chip" id="cat-${k}" data-cat="${k}" style="--c:${c}" aria-pressed="${P.cat === k}"><i></i>${esc(n)}</button>`).join("");
}
function areaOptions(sel) {
  sel.innerHTML = Object.keys(AREAS).map(k => `<option value="${k}">${esc(AREAS[k][P.lang])}</option>`).join("");
}
function renderTools() {
  const t = tr();
  areaOptions($("area")); $("area").value = P.area;
  areaOptions($("homeArea")); $("homeArea").value = P.homeArea;
  $("wx").innerHTML = Object.keys(t.wx).map(k => `<option value="${k}">${esc(t.wx[k])}</option>`).join("");
  $("wx").value = P.wx;
  const w = wxNow(), note = $("wxNote");
  const parts = [];
  if (P.wx === "live") {
    if (liveOk()) {
      const old = Date.now() - S.live.at > FRESH;
      const hm = new Date(S.live.at).toLocaleTimeString(P.lang === "ar" ? "ar-BH-u-nu-latn" : "en-GB", { hour: "2-digit", minute: "2-digit" });
      parts.push(t.liveIs(Math.round(S.live.t), Math.round(S.live.f)) + (t.wxNote[w] ? "" : " · " + t.wx[w]) + (old ? " " + t.liveAt(hm) : ""));
    } else parts.push(liveState === "fail" ? t.liveFail(t.wx[w]) : t.liveLoading);
  }
  if (P.wx === "auto") parts.push(t.wxAutoIs(t.wx[w]));
  if (t.wxNote[w]) parts.push(t.wxNote[w]);
  note.hidden = !parts.length; note.textContent = parts.join(" · ");
  const active = filterChips();
  $("fcount").textContent = active.length || "";
  $("fsum").innerHTML = active.map(s => `<span>${esc(s)}</span>`).join("");
}
function filterChips() {
  const t = tr(), out = [];
  if (P.mood) out.push(t.moods[P.mood]);
  if (P.budget !== "") out.push(t.budgets[P.budget]);
  if (P.time !== "") out.push(t.times[P.time]);
  if (P.comp) out.push(t.comps[P.comp]);
  if (P.io && P.io !== "b") out.push(t.ios[P.io]);
  if (P.at && P.at !== "b") out.push(t.ats[P.at]);
  return out;
}
function renderJar() {
  const t = tr(), { list, relaxed } = pool();
  paintNotes(list);
  $("hint").innerHTML = !list.length
    ? `${esc(t.noMatch)} <button type="button" id="clearF">${esc(t.loosen)}</button>`
    : relaxed.length
      ? `<span class="closest">${esc(t.closest(relaxNames(relaxed)))}</span> <button type="button" id="clearF">${esc(t.loosen)}</button>`
      : esc(t.matches(list.length));
  $("draw").disabled = !list.length;
  const d = dailyAct();
  $("dailyTitle").textContent = L(d)[0];
  $("dailyState").textContent = dailyDone() ? "✓ " + t.dailyDone : t.dailyBonus;
  $("favBadge").textContent = S.favs.length || "";
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  $("install").classList.toggle("on", ios && !standalone && !P.tipOff && location.protocol === "https:");
}
function renderCouples() {
  press($("cpTogether"), P.cp === "together"); press($("cpApart"), P.cp === "apart");
  const q = QUESTIONS[S.qi % QUESTIONS.length], c = CHALLENGES[S.ci % CHALLENGES.length];
  $("qText").textContent = P.lang === "ar" ? q[1] : q[0];
  $("qNum").textContent = `${(S.qi % QUESTIONS.length) + 1} / ${QUESTIONS.length}`;
  $("cText").textContent = P.lang === "ar" ? c[1] : c[0];
  $("cNum").textContent = `${(S.ci % CHALLENGES.length) + 1} / ${CHALLENGES.length}`;
}
const trophy = (col, on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${on ? col : "#8a7aa8"}" opacity="${on ? 1 : .35}"/><path d="M8 6h8v3a4 4 0 0 1-8 0zM8 7H5.5a2.5 2.5 0 0 0 2.6 3M16 7h2.5a2.5 2.5 0 0 1-2.6 3M12 13v3M9 18h6" fill="none" stroke="#2a1145" stroke-width="1.6" stroke-linecap="round"/></svg>`;
function dayLabel(ts) {
  const t = tr(), d = ymd(new Date(ts));
  if (d === today()) return t.today;
  if (d === ymd(new Date(Date.now() - DAY))) return t.yesterday;
  return new Date(ts).toLocaleDateString(P.lang === "ar" ? "ar-BH-u-nu-latn" : "en-GB", { day: "numeric", month: "short" });
}
function renderProgress() {
  const t = tr(), lv = level(S.xp), base = xpFor(lv), nxt = xpFor(lv + 1);
  const pct = Math.round((S.xp - base) / (nxt - base) * 100);
  $("lvlNum").textContent = lv;
  $("ring").style.setProperty("--p", pct + "%");
  $("lvlName").textContent = t.levelNames[Math.min(4, Math.floor((lv - 1) / 2))];
  $("xpBar").style.width = pct + "%";
  $("xpText").textContent = t.toNext(nxt - S.xp);
  $("stXp").textContent = S.xp; $("stStreak").textContent = streak(); $("stDone").textContent = S.hist.length;
  const cols = ["#f0c45a", "#ff6f91", "#7fd3ff", "#5ee0a0", "#b18cff", "#ff8a5c"];
  $("achs").innerHTML = Object.keys(ACH).map((k, i) => {
    const [n, d] = t.ach[k], on = !!S.ach[k];
    return `<li class="${on ? "" : "lock"}">${trophy(cols[i % cols.length], on)}<span><b>${esc(n)}</b><small>${esc(d)}</small></span></li>`;
  }).join("");
  $("hist").innerHTML = S.hist.length ? S.hist.slice(0, 60).map(h => {
    const a = byId[h.id]; if (!a) return "";
    return `<li style="--c:${CATS[a.c].col}"><span class="tag"></span><button type="button" class="open" data-open="${a.id}"><b>${esc(L(a)[0])}</b><small>${esc(catName(a.c, true))} · ${esc(dayLabel(h.at))}</small></button><span class="xp">+${h.xp}</span></li>`;
  }).join("") : `<li class="empty">${esc(t.noHistory)}</li>`;
}
let savedFilter = "all", lastRemoved = null;
function renderSaved() {
  const t = tr();
  const catOf = f => f.legacy ? "classic" : byId[f.id] ? byId[f.id].c : "classic";
  const counts = {}; S.favs.forEach(f => counts[catOf(f)] = (counts[catOf(f)] || 0) + 1);
  if (savedFilter !== "all" && !counts[savedFilter]) savedFilter = "all";
  $("ffilters").innerHTML = S.favs.length ? ["all", ...Object.keys(counts)].map(k =>
    `<button type="button" data-f="${k}" aria-pressed="${savedFilter === k}">${esc(k === "all" ? t.all : k === "classic" ? t.classic : catName(k, true))} ${k === "all" ? S.favs.length : counts[k]}</button>`).join("") : "";
  const shown = S.favs.filter(f => savedFilter === "all" || catOf(f) === savedFilter);
  $("flist").innerHTML = shown.length ? shown.map(f => {
    if (f.legacy) return `<li style="--c:${LEGACY_COL[f.c] || "#ccc"}"><span class="tag"></span><span><b>${esc(f.t)}</b><small>${esc(t.classic)} · ${esc(f.d)}</small></span><button class="rm" type="button" data-rm="${esc(f.at)}" aria-label="${esc(f.t)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`;
    const a = byId[f.id]; if (!a) return "";
    return `<li style="--c:${CATS[a.c].col}"><span class="tag"></span><button type="button" class="open" data-open="${a.id}"><b>${esc(L(a)[0])}</b><small>${esc(catName(a.c, true))}${a.p ? " · " + esc(placeName(a.p)) : ""}</small></button><button class="rm" type="button" data-rm="${esc(f.at)}" aria-label="${esc(L(a)[0])}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`;
  }).join("") : `<li class="empty">${esc(t.noSaved)}</li>`;
  $("favBadge").textContent = S.favs.length || "";
}
function renderSettings() {
  press($("lang-en"), P.lang === "en"); press($("lang-ar"), P.lang === "ar");
  ["auto", "light", "dark"].forEach(k => press($("th-" + k), P.theme === k));
  press($("snd-on"), P.sound); press($("snd-off"), !P.sound);
  press($("soundBtn"), P.sound);
}
function renderAll() { renderCats(); renderTools(); renderJar(); renderCouples(); renderProgress(); renderSaved(); renderSettings(); if (veilOpen()) fillCard(); renderSheet(); }

/* ---------- reveal card ---------- */
let cur = null, curDaily = false, curOpts = null, curDone = false, curRelaxed = [];
const veilOpen = () => $("veil").classList.contains("on");
function fillCard() {
  const a = cur, t = tr(), [title, text] = L(a);
  $("paper").style.setProperty("--c", CATS[a.c].col);
  $("rCat").querySelector("span").textContent = (curDaily ? t.daily + " · " : "") + catName(a.c);
  $("rTitle").textContent = title; $("rText").textContent = text;
  $("rMeta").innerHTML = [t.times[a.t], `<span class="cost">${esc(t.costGuide[a.b])} · ${esc(t.costNote)}</span>`, t.ios[a.io], t.ats[a.at]]
    .map(x => x.startsWith("<span") ? x : `<span>${esc(x)}</span>`).join("");
  const pl = $("rPlace");
  pl.hidden = !a.p;
  if (a.p) {
    const q = encodeURIComponent(placeQuery(a.p));
    $("rPlaceName").textContent = placeName(a.p);
    $("rApple").href = `https://maps.apple.com/?q=${q}`;
    $("rGoogle").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
  const tips = [];
  if (a.io !== "i" && a.f.includes("~") && (wxNow() === "hot" || !coolSeason())) tips.push(t.coolTip);
  if (a.f.includes("w")) tips.push(t.waterTip);
  $("rTip").hidden = !tips.length; $("rTip").textContent = tips.join(" ");
  const why = curDaily ? [t.whyDaily] : [...(curRelaxed.length ? [t.whyClosest(relaxNames(curRelaxed))] : []), ...reasons(a, curOpts || opts())];
  $("rWhy").hidden = !why.length; $("rWhy").textContent = why.length ? `${t.why}: ${why.join(" · ")}` : "";
  const f = isFav(a.id);
  press($("rSave"), f); $("rSave").querySelector("span").textContent = f ? t.saved : t.save;
  $("didIt").disabled = curDone; $("didIt").textContent = curDone ? "✓ " + t.didIt : t.didIt;
  $("shareBox").hidden = true;
}
function showCard(a, o, daily, relaxed) {
  cur = a; curOpts = o; curDaily = !!daily; curDone = false; curRelaxed = relaxed || [];
  S.seen = [a.id, ...S.seen.filter(x => x !== a.id)].slice(0, 12); save();
  fillCard();
  $("veil").classList.add("on");
  sReveal();
  setTimeout(() => $("didIt").focus({ preventScroll: true }), 60);
}
function hideCard() { $("veil").classList.remove("on"); }

let busy = false;
const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
async function drawJar() {
  if (busy) return;
  const { list, o, relaxed } = pool();
  if (!list.length) return;
  busy = true; $("draw").disabled = true; $("draw").textContent = tr().drawing;
  const a = choose(list, o);
  const jar = $("jar"), lid = $("lid"), fly = $("flyer");
  sRattle();
  jar.classList.remove("shake"); void jar.getBoundingClientRect(); jar.classList.add("shake");
  await wait(650);
  lid.classList.add("open");
  fly.style.setProperty("--c", CATS[a.c].col);
  fly.classList.remove("go"); void fly.offsetWidth; fly.classList.add("go");
  await wait(550);
  showCard(a, o, false, relaxed);
  await wait(300);
  lid.classList.remove("open"); jar.classList.remove("shake");
  busy = false; $("draw").disabled = false; $("draw").textContent = tr().shake;
}
function drawDate() {
  const cat = P.cp === "apart" ? "ld" : "couple";
  const { list, o, relaxed } = pool({ cat, comp: "", area: P.area }, ["cat"]);
  const use = list.length ? list : A.filter(a => a.c === cat);
  showCard(choose(use, o), o, false, relaxed);
}

function complete() {
  if (!cur || curDone) return;
  const t = tr(), a = cur, before = level(S.xp);
  const firstInCat = !S.hist.some(h => byId[h.id] && byId[h.id].c === a.c);
  const isDaily = curDaily && !dailyDone();
  const xp = 10 + (a.t >= 240 ? 10 : a.t >= 60 ? 5 : 0) + (firstInCat ? 5 : 0) + (isDaily ? 25 : 0);
  S.hist.unshift({ id: a.id, at: Date.now(), xp });
  S.xp += xp;
  if (isDaily) { S.daily = { date: today(), done: true }; S.dailyCount++; }
  const got = checkAch();
  save(); curDone = true; fillCard();
  sDone();
  toastQ(t.xpGain(xp), true);
  if (level(S.xp) > before) toastQ(t.levelUp(level(S.xp)), true);
  got.forEach(k => toastQ(`${t.unlocked}: ${t.ach[k][0]}`, true));
  renderJar(); renderProgress();
}
function toggleFav() {
  const t = tr(), a = cur;
  if (isFav(a.id)) { S.favs = S.favs.filter(f => f.id !== a.id); toast(t.removedToast); }
  else { S.favs.unshift({ id: a.id, at: Date.now() }); toast(t.savedToast); const got = checkAch(); got.forEach(k => toastQ(`${t.unlocked}: ${t.ach[k][0]}`, true)); }
  save(); fillCard(); renderSaved(); renderProgress();
}
async function shareText(text) {
  const t = tr();
  try {
    if (navigator.share) { await navigator.share({ title: t.appName, text }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(t.copied); return; } catch (e) {}
  if (veilOpen()) { const box = $("shareBox"); box.hidden = false; box.value = text; box.select(); toast(t.shareFail); return; }
  $("copyBox").value = text; $("copyVeil").classList.add("on"); setTimeout(() => $("copyBox").select(), 50);
}
function shareCur() {
  const a = cur, [ti, d] = L(a);
  let text = tr().shareText(ti, d);
  if (a.p) text += `\n${placeName(a.p)}: https://maps.apple.com/?q=${encodeURIComponent(placeQuery(a.p))}`;
  shareText(text);
}

/* ---------- filter sheet ---------- */
const GROUPS = [
  ["mood", "mood", () => Object.keys(tr().moods).map(k => [k, tr().moods[k]])],
  ["budget", "budget", () => tr().budgets.map((n, i) => [String(i), n])],
  ["time", "time", () => Object.keys(tr().times).map(k => [k, tr().times[k]])],
  ["comp", "company", () => Object.keys(tr().comps).map(k => [k, tr().comps[k]])],
  ["io", "setting", () => ["i", "o"].map(k => [k, tr().ios[k]])],
  ["at", "where", () => ["h", "o"].map(k => [k, tr().ats[k]])]
];
function renderSheet() {
  const t = tr();
  $("fgroups").innerHTML = GROUPS.map(([g, label, items]) =>
    `<div class="fg"><p>${esc(t[label])}</p><div role="group" aria-label="${esc(t[label])}">` +
    [["", t.any], ...items()].map(([v, n]) => `<button type="button" id="f-${g}-${v || "any"}" data-g="${g}" data-v="${v}" aria-pressed="${String(P[g]) === v}">${esc(n)}</button>`).join("") +
    `</div></div>`).join("");
  const r = pool();
  $("sheetCount").textContent = r.relaxed.length ? t.closestShort : t.matches(r.list.length);
}

/* ---------- navigation ---------- */
function show(v) {
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("on", s.id === "v-" + v));
  document.querySelectorAll(".tabs button").forEach(b => b.dataset.v === v ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/* ---------- events ---------- */
const set = (k, v) => { P[k] = v; save(); };
$("cats").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; set("cat", b.dataset.cat); renderCats(); renderJar(); });
$("area").addEventListener("change", e => { set("area", e.target.value); renderJar(); });
$("wx").addEventListener("change", e => { set("wx", e.target.value); renderTools(); renderJar(); fetchLive(); });
$("homeArea").addEventListener("change", e => { set("homeArea", e.target.value); set("area", e.target.value); renderTools(); renderJar(); });
$("draw").addEventListener("click", drawJar);
$("hint").addEventListener("click", e => { if (e.target.id !== "clearF") return; ["mood", "budget", "time", "comp", "io", "at"].forEach(k => P[k] = ""); P.cat = "all"; save(); renderAll(); });
$("daily").addEventListener("click", () => showCard(dailyAct(), opts(), true));
$("filterBtn").addEventListener("click", () => { renderSheet(); $("sheet").classList.add("on"); });
$("fgroups").addEventListener("click", e => {
  const b = e.target.closest("button[data-g]"); if (!b) return;
  set(b.dataset.g, String(P[b.dataset.g]) === b.dataset.v ? "" : b.dataset.v);
  renderSheet(); renderTools(); renderJar();
});
$("fReset").addEventListener("click", () => { ["mood", "budget", "time", "comp", "io", "at"].forEach(k => P[k] = ""); save(); renderSheet(); renderTools(); renderJar(); });
$("fDone").addEventListener("click", () => $("sheet").classList.remove("on"));
$("sheet").addEventListener("click", e => { if (e.target.id === "sheet") $("sheet").classList.remove("on"); });

$("rClose").addEventListener("click", hideCard);
$("veil").addEventListener("click", e => { if (e.target.id === "veil") hideCard(); });
$("didIt").addEventListener("click", complete);
$("rSave").addEventListener("click", toggleFav);
$("rShare").addEventListener("click", shareCur);
$("rAgain").addEventListener("click", () => {
  hideCard();
  const onJar = $("v-jar").classList.contains("on");
  setTimeout(() => onJar && !curDaily ? drawJar() : (curOpts && (curOpts.cat === "couple" || curOpts.cat === "ld") ? drawDate() : drawJar()), reduce ? 0 : 250);
});
$("rSkip").addEventListener("click", () => { S.skips[cur.id] = (S.skips[cur.id] || 0) + 1; save(); toast(tr().skipToast); hideCard(); });
addEventListener("keydown", e => { if (e.key === "Escape") { hideCard(); $("sheet").classList.remove("on"); } });

document.querySelector(".tabs").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (b) show(b.dataset.v); });
$("cpTogether").addEventListener("click", () => { set("cp", "together"); renderCouples(); });
$("cpApart").addEventListener("click", () => { set("cp", "apart"); renderCouples(); });
$("drawDate").addEventListener("click", drawDate);
$("nextQ").addEventListener("click", () => { S.qi++; save(); renderCouples(); });
$("nextC").addEventListener("click", () => { S.ci++; save(); renderCouples(); });
$("shareQ").addEventListener("click", () => shareText($("qText").textContent));
$("sendC").addEventListener("click", () => shareText(`${tr().challengeTitle}: ${$("cText").textContent}`));

const openFromList = e => { const b = e.target.closest("[data-open]"); if (b && byId[b.dataset.open]) showCard(byId[b.dataset.open], opts()); };
$("hist").addEventListener("click", openFromList);
$("flist").addEventListener("click", e => {
  const rm = e.target.closest("[data-rm]");
  if (rm) {
    const i = S.favs.findIndex(f => String(f.at) === rm.dataset.rm); if (i < 0) return;
    lastRemoved = { f: S.favs[i], i }; S.favs.splice(i, 1); save(); renderSaved();
    const f = lastRemoved.f, name = f.legacy ? f.t : L(byId[f.id])[0];
    $("undo").innerHTML = `${esc(tr().removed(name))} <button type="button" id="undoBtn">${esc(tr().undo)}</button>`;
    return;
  }
  openFromList(e);
});
$("undo").addEventListener("click", e => { if (e.target.id !== "undoBtn" || !lastRemoved) return; S.favs.splice(lastRemoved.i, 0, lastRemoved.f); lastRemoved = null; save(); renderSaved(); $("undo").textContent = ""; });
$("ffilters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; savedFilter = b.dataset.f; renderSaved(); });

const setLang = l => { set("lang", l); applyLang(); };
$("langBtn").addEventListener("click", () => setLang(P.lang === "ar" ? "en" : "ar"));
$("lang-en").addEventListener("click", () => setLang("en"));
$("lang-ar").addEventListener("click", () => setLang("ar"));
["auto", "light", "dark"].forEach(k => $("th-" + k).addEventListener("click", () => { set("theme", k); applyTheme(); renderSettings(); }));
const setSound = on => { set("sound", on); renderSettings(); if (on) tone(880, .15); };
$("snd-on").addEventListener("click", () => setSound(true));
$("snd-off").addEventListener("click", () => setSound(false));
$("soundBtn").addEventListener("click", () => setSound(!P.sound));
$("shareApp").addEventListener("click", () => shareText(`${tr().shareAppText}\nhttps://cybermeow-glitch.github.io/mystery-jar/`));
$("copyClose").addEventListener("click", () => $("copyVeil").classList.remove("on"));
$("installX").addEventListener("click", () => { set("tipOff", true); renderJar(); });
$("copyData").addEventListener("click", async () => {
  const text = JSON.stringify(S);
  try { await navigator.clipboard.writeText(text); toast(tr().copied); } catch (e) { toast(tr().shareFail); }
});
$("resetAll").addEventListener("click", () => $("resetBox").hidden = false);
$("resetNo").addEventListener("click", () => $("resetBox").hidden = true);
$("resetYes").addEventListener("click", () => {
  const keep = { lang: P.lang, theme: P.theme, sound: P.sound };
  S = { prefs: { ...DEF, ...keep }, favs: [], hist: [], skips: {}, xp: 0, daily: {}, dailyCount: 0, ach: {}, seen: [], qi: 0, ci: 0 };
  try { localStorage.removeItem(OLD_FAVS); } catch (e) {}
  save(); location.reload();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);
addEventListener("claude:export", e => e.detail.setRows("#flist", S.favs.map(f => f.legacy ? { Category: "Classic", Activity: f.t, Details: f.d } : byId[f.id] ? { Category: CATS[byId[f.id].c].en, Activity: byId[f.id].en[0], Details: byId[f.id].en[1] } : null).filter(Boolean)));

/* ---------- start ---------- */
applyTheme(); applyLang(); save();
fetchLive();
setInterval(() => fetchLive(), FRESH);
document.addEventListener("visibilitychange", () => { if (!document.hidden) fetchLive(); });
addEventListener("online", () => fetchLive(true));
const splash = $("splash");
setTimeout(() => { splash.classList.add("gone"); setTimeout(() => splash.remove(), 500); }, reduce ? 0 : 900);
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
