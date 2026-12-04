const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };

// Account-specific storage for study progress.
const ACCOUNT_STORAGE_KEYS = new Set([
  "wk2_srs",
  "wk2_days",
  "wk2_tests",
  "wk2_xp",
  "wk2_total_xp",
  "wk_known"
]);

let activeAccountUid = null;

const storageKey = k =>
  ACCOUNT_STORAGE_KEYS.has(k) && activeAccountUid
    ? `wk2_account_${activeAccountUid}_${k}`
    : k;

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(storageKey(k));
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(storageKey(k), JSON.stringify(v));
    } catch (e) { }
  },
  setAccount(uid) {
    activeAccountUid = uid || null;
  },
  getAccount() {
    return activeAccountUid;
  }
};

const termOf = x => x.term || "Spring";
const keyOf = c => (termOf(c) === "Spring" ? "" : termOf(c) + "|") + c.w + "|" + c.q;
const gk = c => termOf(c) + "||" + c.g;
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d) };
const daysBetween = (a, b) => Math.round((new Date(b + "T00:00") - new Date(a + "T00:00")) / 864e5);
const fmt = s => new Date(s + "T00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

const cfg = Object.assign({ zh: true, ac: false, rev: false }, store.get("wk2_cfg", {}));
const srs = store.get("wk2_srs", {});
const days = store.get("wk2_days", []);
const INTERVAL = [0, 0, 1, 3, 7, 14];
const ASK_ZH=false;

window.activateAccountStorage = uid => {
  store.setAccount(uid);

  const savedSrs = store.get("wk2_srs", {});
  const savedDays = store.get("wk2_days", []);

  Object.keys(srs).forEach(k => delete srs[k]);
  Object.assign(srs, savedSrs);

  days.splice(0, days.length, ...savedDays);

  console.log(
    "Account storage activated:",
    uid || "Guest",
    "Cards:",
    Object.keys(srs).length,
    "Study days:",
    days.length
  );
};

const saveCfg = () => store.set("wk2_cfg", cfg);
const ping = () => { if (window.queueSync) window.queueSync() };
const saveSrs = () => { store.set("wk2_srs", srs); ping() };
function touchDay() { const t = today(); if (!days.includes(t)) { days.push(t); store.set("wk2_days", days.slice(-90)); ping() } }
function streak() { let n = 0; const d = new Date(); if (!days.includes(ymd(d))) d.setDate(d.getDate() - 1); while (days.includes(ymd(d))) { n++; d.setDate(d.getDate() - 1) } return n }

const initialWeeklyXp = store.get("wk2_xp", { weekId: "", xp: 0 });
let initialTotalXp = store.get("wk2_total_xp", null);

if (initialTotalXp === null || !Number.isFinite(Number(initialTotalXp))) {
  initialTotalXp = Math.max(0, Number(initialWeeklyXp.xp) || 0);
  store.set("wk2_total_xp", initialTotalXp);
} else {
  initialTotalXp = Math.max(0, Number(initialTotalXp) || 0);
  store.set("wk2_total_xp", initialTotalXp);
}

window.getTotalXp = () => Math.max(0, Number(store.get("wk2_total_xp", 0)) || 0);

const baseVis = c => (ASK_ZH&&cfg.zh||c.kind!=="zh") && (cfg.jobs || c.kind !== "job") && (cfg.ac || (c.kind !== "ac" && c.g !== "Aircraft"));
const visible = c => baseVis(c) && (cfg.term === "All" || termOf(c) === cfg.term || c.kind === "job");
const weeksIn = tm => [...new Set(C.filter(c => termOf(c) === tm && c.kind !== "job").map(c => c.w))].sort((a, b) => a - b);
const weeksFor = t => t.scope || (t.w === 5 ? [1, 2, 3, 4] : t.w === 9 ? weeksIn(termOf(t)) : [t.w]);
const nextTest = () => SCHED.find(t => t.d >= today() && t.w !== 0) || SCHED[SCHED.length - 1];
const scopeCards = (ws, tm) => C.filter(c => baseVis(c) && termOf(c) === tm && ws.includes(c.w));
const box = c => (srs[keyOf(c)] || { b: 0 }).b;
const isDue = c => { const s = srs[keyOf(c)]; return !s || s.d <= today() };
const mastered = c => box(c) >= 4;

function rate(c, ok) {
  const k = keyOf(c);
  const prior = srs[k] || {};
  const prev = prior.b || 0;
  const b = ok ? Math.min(5, Math.max(2, prev + 1)) : 1;

  srs[k] = {
    b,
    d: addDays(INTERVAL[b]),
    t: Date.now(),
    xpDate: prior.xpDate || "",
    masteryXpAwarded: !!prior.masteryXpAwarded
  };

  const currentWeek = window.getCurrentWeekId
    ? window.getCurrentWeekId()
    : today();

  const xpStore = store.get("wk2_xp", {
    weekId: currentWeek,
    xp: 0
  });

  if (xpStore.weekId !== currentWeek) {
    xpStore.weekId = currentWeek;
    xpStore.xp = 0;
    xpStore.xpAt = 0;
  }

  let earnedXp = 0;

  if (ok && prior.xpDate !== today()) {
    earnedXp += 10;
    srs[k].xpDate = today();

    if (b >= 4 && prev < 4 && !prior.masteryXpAwarded) {
      earnedXp += 50;
      srs[k].masteryXpAwarded = true;
    }
  }

  xpStore.xp = (Number(xpStore.xp) || 0) + earnedXp;

  // Record when the cadet reaches their new weekly XP total.
  if (earnedXp > 0) {
    xpStore.xpAt = Date.now();
  }

  store.set("wk2_xp", xpStore);

  if (earnedXp > 0) {
    const lifetimeXp = Math.max(
      0,
      Number(store.get("wk2_total_xp", 0)) || 0
    );

    store.set("wk2_total_xp", lifetimeXp + earnedXp);
  }

  saveSrs();
  touchDay();
}

function photos(c) {
  const p = (IMG[c.g] || {})[c.q];
  if (!p) return [];
  if (typeof p === "string") return [[p, ""]];
  if (Array.isArray(p)) return p.map(i => typeof i === "string" ? [i, ""] : [i[0], i[1] || ""]).filter(i => i[0]);
  return [p.uurp && [p.uurp, "Utility Uniform"], p.erb && [p.erb, "Epaulet"]].filter(Boolean);
}

function shots(c, quiet) {
  const l = photos(c); if (!l.length) return "";
  const name = c.a.split("\n")[0];
  return `<div class="shots">${l.map(([src, cap]) => `<figure class="shot"><img class="pic" src="${esc(src)}" alt="${quiet ? "" : esc(cap || name)}" loading="lazy">${cap && !quiet ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`).join("")}</div>`;
}

(function () {
  const k = store.get("wk_known", []);
  if (k.length && !Object.keys(srs).length) { k.forEach(x => { srs[x] = { b: 3, d: addDays(3) } }); saveSrs() }
})();

let D = null, RC = null, T = null, tick = null;

function startDrill(cards, smart) {
  const tier = c => box(c) > 0 && isDue(c) ? 0 : !box(c) ? 1 : 2;
  const part = n => shuffle(cards.filter(c => tier(c) === n)).sort((x, y) => box(x) - box(y));
  const q = smart ? [...part(0), ...part(1).slice(0, 20)] : [...part(0), ...part(1), ...part(2)];
  RC = null; D = { q: q.slice(0, 60), src: cards, i: 0, on: false, hit: 0, miss: 0 };
  if (location.hash !== "#drill") location.hash = "drill"; else render();
}

function home() {
  const t = nextTest(), sc = scopeCards(weeksFor(t), termOf(t)), all = C.filter(visible);
  const left = Math.max(0, daysBetween(today(), t.d));
  const due = sc.filter(c => box(c) > 0 && isDue(c)).length;
  const tiles = [...new Set(all.map(gk))].map(g => {
    const cs = all.filter(c => gk(c) === g);
    const bx = [0, 1, 2, 3, 4, 5].map(n => cs.filter(c => box(c) === n).length);
    const done = cs.length > 0 && bx[4] + bx[5] === cs.length;
    return `<button class="tile${done ? " cleared" : ""}" data-g="${esc(g)}">${done ? '<em class="stamp">Cleared</em>' : ""}<b>${esc(cs[0].g)}</b><span>${cfg.term === "All" && terms().length > 1 && cs[0].kind !== "job" ? termLabel(termOf(cs[0])) + ", " : ""}${cs[0].w ? "Week " + cs[0].w + ", " : "Reference, "}${cs.length} cards, ${bx[4] + bx[5]} mastered</span><i class="seg">${bx.map((n, i) => `<u class="b${i}" style="flex:${n}"></u>`).join("")}</i></button>`;
  }).join("");
  $("#app").innerHTML = `
  <section class="hero"><div><p class="kick">UP NEXT</p><h2>${esc(t.t)}</h2><p>${left === 0 ? "Today" : left + (left === 1 ? " day" : " days")} away, ${fmt(t.d)}. ${esc(t.f)}</p></div><button class="btn go" id="goTest">Study this test</button></section>
  <div class="stats"><div class="stat"><b>${all.filter(mastered).length}<small>/${all.length}</small></b><span>Mastered</span></div><div class="stat"><b>${streak()}</b><span>Day streak</span></div><div class="stat"><b>${due}</b><span>Due for review</span></div></div>
  <h2 class="h">Topics</h2><p class="sub">Tap a topic to drill it. The bar shows how far each card has climbed, from new on the left to mastered on the right.</p>
  <div class="tiles">${tiles}</div>`;
  $("#goTest").onclick = () => startDrill(sc);
  document.querySelectorAll(".tile").forEach(b => b.onclick = () => startDrill(all.filter(c => gk(c) === b.dataset.g)));
}

function drill() {
  const app = $("#app");
  if (RC) {
    const q = RC.qs[RC.i];
    if (!q) {
      app.innerHTML = `<div class="done"><b>${RC.hit}/${RC.qs.length}</b><p>Photo drill complete.</p><div class="acts"><button class="btn go" id="again">Back to drill</button></div></div>`;
      $("#again").onclick = () => { RC = null; render() }; return;
    }
    app.innerHTML = `<div class="prog"><i style="width:${RC.i / RC.qs.length * 100}%"></i></div><div class="qcard">${qPrompt(q)}</div><div class="opts">${q.opts.map((o, j) => `<button class="ans" data-j="${j}">${esc(o)}</button>`).join("")}</div><div class="acts" style="margin-top:14px"><button class="btn go" id="nx" hidden>Next</button></div>`;
    document.querySelectorAll(".ans").forEach(b => b.onclick = () => {
      if (RC.pick != null) return;
      const j = +b.dataset.j; RC.pick = j; const ok = q.opts[j] === q.right; rate(q.c, ok); if (ok) RC.hit++;
      document.querySelectorAll(".ans").forEach((x, k) => { if (q.opts[k] === q.right) x.classList.add("right"); else if (k === j) x.classList.add("wrong") });
      $("#nx").hidden = false; $("#nx").focus();
    });
    $("#nx").onclick = () => { RC.i++; RC.pick = null; render() };
    return;
  }
  if (D) {
    const c = D.q[D.i];
    if (!c) {
      const m = C.filter(visible).filter(mastered).length;
      app.innerHTML = `<div class="done"><b>${D.hit}/${D.hit + D.miss}</b><p>${D.q.length ? "Session complete. You have " + m + " cards mastered overall." : "Nothing to review right now. Come back tomorrow or pick a topic from Home."}</p><div class="acts"><button class="btn go" id="again">Back to drill</button>${D.src && D.src.length ? '<button class="btn" id="prac">Practice these anyway</button><button class="btn" id="rst">Reset these cards</button>' : ""}<button class="btn" id="toHome">Home</button></div></div>`;
      $("#again").onclick = () => { D = null; render() }; $("#toHome").onclick = () => { D = null; location.hash = "home" }; if ($("#prac")) $("#prac").onclick = () => startDrill(D.src); if ($("#rst")) $("#rst").onclick = () => { if (confirm("Reset progress for these " + D.src.length + " cards?")) { const src = D.src; src.forEach(c => { const k = keyOf(c); srs[k] = Object.assign({}, srs[k], { b: 0, d: today(), t: Date.now() }) }); saveSrs(); startDrill(src) } }; return;
    }
    const P = `<p class="ft">${esc(c.q)}</p>`;
    const A = `${shots(c)}<p class="ft${c.kind === "zh" ? " zh" : ""}">${esc(c.a)}</p>`;
    const [f, b] = cfg.rev ? [A, P] : [P, A];
    app.innerHTML = `<div class="prog"><i style="width:${D.i / D.q.length * 100}%"></i></div>
    <div class="flip ${D.on ? "on" : ""}" id="flip"><div class="face front"><div class="tag"><span>${c.w ? "Week " + c.w + ", " : ""}${esc(c.g)}</span><span>${box(c) ? "Box " + box(c) : "New"}</span></div>${f}</div><div class="face back"><div class="tag"><span>${c.w ? "Week " + c.w + ", " : ""}${esc(c.g)}</span><span>${box(c) ? "Box " + box(c) : "New"}</span></div>${b}</div></div>
    <div class="acts">${D.on ? '<button class="btn miss" id="miss">Missed it</button><button class="btn hit" id="hit">Got it</button>' : '<button class="btn go" id="show">Show answer</button>'}</div>
    <div class="row"><button class="tg" id="quit">End session</button></div>`;
    const next = () => { D.i++; D.on = false; render() };
    $("#flip").onclick = () => { D.on = !D.on; render() };
    if (D.on) { $("#miss").onclick = () => { rate(c, false); D.miss++; D.q.splice(Math.min(D.q.length, D.i + 4), 0, c); next() }; $("#hit").onclick = () => { rate(c, true); D.hit++; next() } }
    else $("#show").onclick = () => { D.on = true; render() };
    $("#quit").onclick = () => { D = null; render() };
    return;
  }
  const t = nextTest(), sc = scopeCards(weeksFor(t), termOf(t)), all = C.filter(visible);
  const n = a => a.filter(c => box(c) > 0 && isDue(c)).length;
  app.innerHTML = `<h2 class="h">Drill</h2><p class="sub">Cards you miss come back sooner. Cards you get right come back after a longer gap.</p>
  <div class="opts">
    <button class="opt" data-s="test"><b>${esc(t.t)} set</b><span>${sc.length} cards, ${n(sc)} due</span></button>
    <button class="opt" data-s="due"><b>Due for review</b><span>${n(all)} cards across every topic</span></button>
    <button class="opt" data-s="weak"><b>Weak spots</b><span>${all.filter(c => box(c) === 1).length} cards you keep missing</span></button>
    <button class="opt" data-s="all"><b>Everything</b><span>${all.length} cards, new ones mixed in</span></button>
    <button class="opt" data-s="rec"><b>Photo recognition</b><span>${all.filter(c => photos(c).length).length} cards with photos</span></button>
  </div>
    <div class="row"><button class="tg" id="rev" aria-pressed="${cfg.rev}">Answer first</button>${ASK_ZH?'<button class="tg" id="zh" aria-pressed="'+cfg.zh+'">Chinese phrases</button>':""}<button class="tg" id="ac" aria-pressed="${cfg.ac}">Aircraft (FTP only)</button><button class="tg" id="jobs" aria-pressed="${cfg.jobs}">Career codes</button><button class="tg" id="rall">Reset all progress</button></div>`;
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => { const s = b.dataset.s; if (s === "rec") { const ph = all.filter(c => photos(c).length); if (!ph.length) return; D = null; RC = { qs: shuffle(ph).slice(0, 20).map(c => buildQ(c, all, true)), i: 0, hit: 0, pick: null }; render(); return } startDrill(s === "test" ? sc : s === "due" ? all.filter(c => box(c) > 0) : s === "weak" ? all.filter(c => box(c) === 1) : all, s === "due") });
  ["rev",...(ASK_ZH?["zh"]:[]),"ac","jobs"].forEach(k => $("#" + k).onclick = () => { cfg[k] = !cfg[k]; saveCfg(); render() });
  $("#rall").onclick = () => { if (confirm("Reset all card progress?")) { Object.keys(srs).forEach(k => { srs[k] = Object.assign({}, srs[k], { b: 0, d: today(), t: Date.now() }) }); saveSrs(); render() } };
}
let RS = null;
function recite() {
  const app = $("#app");
  if (!RS) {
    app.innerHTML = `<h2 class="h">Recite</h2><p class="sub">Say each line out loud first, then reveal it to check yourself.</p><div class="list">${R.map((r, i) => [r, i]).filter(([r]) => cfg.term === "All" || termOf(r) === cfg.term).map(([r, i]) => `<button class="ritem" data-i="${i}">${esc(r.t)}<span>Week ${r.w}${r.l.length ? ", " + r.l.filter(x => x[0] !== "#").length + " lines" : ", check against the guide"}</span></button>`).join("")}</div>`;
    document.querySelectorAll(".ritem").forEach(b => b.onclick = () => { RS = { r: R[+b.dataset.i], n: 0, hint: false }; render() }); return;
  }
  const r = RS.r;
  if (!r.l.length) {
    app.innerHTML = `<h2 class="h">${esc(r.t)}</h2><p class="note">Say or write it from memory, then open the study guide to Week ${r.w} and compare line by line. Add the lyrics to songs.js to practice it here.</p><button class="btn" id="back">Back to list</button>`;
    $("#back").onclick = () => { RS = null; render() }; return;
  }
  const total = r.l.filter(x => x[0] !== "#").length; let seen = 0;
  const hintOf = x => x.split(" ").map(w => w.replace(/[A-Za-z0-9']+/, m => m[0] + "_".repeat(Math.max(0, m.length - 1)))).join(" ");
  const rows = r.l.map(x => {
    if (x[0] === "#") return `<p class="ln head">${esc(x.slice(1).trim())}</p>`;
    const k = seen++;
    if (k < RS.n) return `<p class="ln">${esc(x)}</p>`;
    return RS.hint ? `<p class="ln hint" data-k="${k}">${esc(hintOf(x))}</p>` : `<p class="ln hide" data-k="${k}">${esc(x)}</p>`;
  }).join("");
  app.innerHTML = `<h2 class="h">${esc(r.t)}</h2><p class="sub">${RS.n} of ${total} lines shown</p><div class="lines">${rows}</div>
  <div class="acts"><button class="btn go" id="nx">Show next line</button><button class="btn" id="ht">${RS.hint ? "Hide hints" : "Letter hints"}</button><button class="btn" id="all">Show all</button><button class="btn" id="back">Back to list</button></div>`;
  $("#nx").onclick = () => { RS.n = Math.min(total, RS.n + 1); render() };
  $("#ht").onclick = () => { RS.hint = !RS.hint; render() };
  $("#all").onclick = () => { RS.n = total; render() };
  $("#back").onclick = () => { RS = null; render() };
}

function buildQ(c, pool, photo) {
  const right = c.a.split("\n").filter(l => !l.trim().startsWith("/")).join(" / ");
  const distractors = shuffle(pool.filter(x => x !== c && x.g === c.g)).slice(0, 3).map(x => x.a.split("\n").filter(l => !l.trim().startsWith("/")).join(" / "));
  const opts = shuffle([right, ...distractors]);
  return { c, right, opts, img: photo && photos(c).length > 0 };
}

function qPrompt(q) {
  const c = q.c;
  return q.img
    ? `${shots(c)}<p class="ft">${esc(c.q)}</p>`
    : `<p class="ft">${esc(c.q)}</p>`;
}

const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const accepted = c => {
  const set = new Set();
  const add = x => {
    const k = norm(x);
    if (k) set.add(k);
  };
  add(c.a);
  c.a.split("\n").forEach(add);
  c.q.split("\n").forEach(line => {
    const m = line.match(/\(([^)]+)\)/);
    if (m && /^[A-Za-z0-9\/\- ]{2,12}$/.test(m[1])) add(m[1]);
  });
  return set;
};
const typedMatch = (x, c) => {
  const k = norm(x || "");
  return !!k && accepted(c).has(k);
};

function canType(c) {
  const answer = c.a.split("\n").filter(l => !l.trim().startsWith("/")).join(" / ");
  return answer.length > 0 && answer.length <= 100;
}
function finish() {
  T.res.forEach((ok, j) => rate(T.qs[j].c, ok));
  const h = store.get("wk2_tests", []);
  h.unshift({ d: today(), l: T.label, s: T.res.filter(Boolean).length, n: T.qs.length });
  store.set("wk2_tests", h.slice(0, 8)); ping();
  T.done = true; render();
}

const TS = { mode: "sets", set: 0, weeks: new Set(), topics: new Set() };
function setupView() {
  const app = $("#app");
  const nt = nextTest(), tm = cfg.term === "All" ? termOf(nt) : cfg.term;
  const sets = [["Next test", scopeCards(weeksFor(nt), termOf(nt))], ...SCHED.filter(x => x.big && termOf(x) === tm).map(x => [x.t, scopeCards(weeksFor(x), tm)]), ["Everything", C.filter(visible)]];
  const vis = C.filter(visible);
  const weeks = [...new Set(vis.filter(c => c.kind !== "job").map(c => c.w))].sort((a, b) => a - b);
  const tops = [...new Map(vis.map(c => [gk(c), c])).values()].sort((a, b) => a.w - b.w || a.g.localeCompare(b.g));
  const n = cfg.tn || 20;
  const pk = cs => cfg.typed ? cs.filter(canType) : cs;
  if (TS.set >= sets.length) TS.set = 0;
  let pool, label;
  if (TS.mode === "weeks") { pool = vis.filter(c => c.kind !== "job" && TS.weeks.has(c.w)); label = "Weeks " + [...TS.weeks].sort((a, b) => a - b).join(", ") }
  else if (TS.mode === "topics") { pool = vis.filter(c => TS.topics.has(gk(c))); const f = tops.find(c => TS.topics.has(gk(c))); label = f && TS.topics.size === 1 ? f.g : TS.topics.size + " topics" }
  else { label = sets[TS.set][0]; pool = sets[TS.set][1] }
  pool = pk(pool);
  const hist = store.get("wk2_tests", []);
  const panel = TS.mode === "weeks"
    ? `<div class="row">${weeks.map(w => `<button class="tg" data-w="${w}" aria-pressed="${TS.weeks.has(w)}">${w ? "Week " + w : "No week"}</button>`).join("")}<button class="tg" id="clr">Clear</button></div>`
    : TS.mode === "topics"
      ? `<div class="chips">${tops.map(c => `<button class="tg" data-t="${esc(gk(c))}" aria-pressed="${TS.topics.has(gk(c))}">${esc(c.g)} <small>${c.w ? "Week " + c.w : "Reference"}</small></button>`).join("")}</div><div class="row"><button class="tg" id="clr">Clear</button></div>`
      : `<div class="row">${sets.map(([l, cs], i) => `<button class="tg" data-s="${i}" aria-pressed="${i === TS.set}">${esc(l)} (${pk(cs).length})</button>`).join("")}</div>`;
  app.innerHTML = `<h2 class="h">Test</h2><p class="sub">No feedback until you submit, like the real thing. ${Math.min(n, pool.length || n)} questions in ${Math.round(Math.min(n, pool.length || n) * .75)} minutes.</p>
  <div class="srow"><span class="lbl">Format</span><button class="tg" data-f="mc" aria-pressed="${!cfg.typed}">Multiple choice</button><button class="tg" data-f="ty" aria-pressed="${!!cfg.typed}">Typed answers</button></div>
  ${cfg.typed ? '<p class="note">Capital letters and punctuation do not matter, but spelling does. Long answers like the Code of Conduct are left out because they are too long to type.</p>' : ""}
  <div class="srow"><span class="lbl">Questions</span>${[10, 20, 30].map(x => `<button class="tg" data-n="${x}" aria-pressed="${x === n}">${x}</button>`).join("")}</div>
  <div class="srow"><span class="lbl">Cover</span><button class="tg" data-m="sets" aria-pressed="${TS.mode === "sets"}">Quick sets</button><button class="tg" data-m="weeks" aria-pressed="${TS.mode === "weeks"}">By week</button><button class="tg" data-m="topics" aria-pressed="${TS.mode === "topics"}">By topic</button></div>
  ${panel}
  <div class="srow"><button class="btn go" id="start" ${pool.length < 4 ? "disabled" : ""}>Start test</button><span class="sub" style="margin:0">${pool.length} cards available${pool.length && pool.length < 4 ? ", need at least 4" : ""}</span></div>
  ${hist.length ? `<details class="det"><summary>Recent scores</summary><div class="tw"><table><tbody>${hist.map(h => `<tr><td>${fmt(h.d)}</td><td>${esc(h.l)}</td><td>${h.s}/${h.n}</td></tr>`).join("")}</tbody></table></div></details>` : ""}`;
  const go = () => render();
  document.querySelectorAll("#app [data-f]").forEach(b => b.onclick = () => { cfg.typed = b.dataset.f === "ty"; saveCfg(); go() });
  document.querySelectorAll("#app [data-n]").forEach(b => b.onclick = () => { cfg.tn = +b.dataset.n; saveCfg(); go() });
  document.querySelectorAll("#app [data-m]").forEach(b => b.onclick = () => { TS.mode = b.dataset.m; go() });
  document.querySelectorAll("#app [data-s]").forEach(b => b.onclick = () => { TS.set = +b.dataset.s; go() });
  document.querySelectorAll("#app [data-w]").forEach(b => b.onclick = () => { const w = +b.dataset.w; TS.weeks.has(w) ? TS.weeks.delete(w) : TS.weeks.add(w); go() });
  document.querySelectorAll("#app [data-t]").forEach(b => b.onclick = () => { const k = b.dataset.t; TS.topics.has(k) ? TS.topics.delete(k) : TS.topics.add(k); go() });
  if ($("#clr")) $("#clr").onclick = () => { TS.weeks.clear(); TS.topics.clear(); go() };
  $("#start").onclick = () => { if (pool.length >= 4) startTest(pool, Math.min(n, pool.length), label, cfg.typed) };
}

function test() {
  const app = $("#app");
  if (!T) { setupView(); return }
  if (T.done) {
    const n = T.qs.length, s = T.res.filter(Boolean).length, pct = Math.round(s / n * 100);
    const by = {}; T.qs.forEach((q, j) => { const g = q.c.g; by[g] = by[g] || [0, 0]; by[g][1]++; if (T.res[j]) by[g][0]++ });
    const missed = T.qs.filter((q, j) => !T.res[j]);
    app.innerHTML = `<div class="done"><b>${s}/${n}</b><p>${pct}%, finished in ${mmss(T.used)}</p></div>
    <h2 class="h" style="margin-top:22px">By topic</h2><div class="tw"><table><tbody>${Object.entries(by).map(([g, v]) => `<tr><td>${esc(g)}</td><td>${v[0]}/${v[1]}</td></tr>`).join("")}</tbody></table></div>
    ${missed.length ? `<h2 class="h" style="margin-top:22px">Missed</h2><div class="rows">${missed.map(q => `<div class="miss-item">${q.img ? shots(q.c) : `<b>${esc(q.c.q)}</b>`}<p>Correct: ${esc(q.right)}${q.typed ? `<br>You typed: ${esc(q.typed)}` : ""}</p></div>`).join("")}</div>` : ""}
    <div class="acts" style="margin-top:18px">${missed.length ? '<button class="btn go" id="retry">Retry missed</button>' : ""}<button class="btn" id="newt">New test</button><button class="btn" id="toHome">Home</button></div>`;
    if (missed.length) $("#retry").onclick = () => startTest(missed.map(q => q.c), missed.length, "Retry missed", T.typed);
    $("#newt").onclick = () => { T = null; render() };
    $("#toHome").onclick = () => { T = null; location.hash = "home" };
    return;
  }
  const q = T.qs[T.i], n = T.qs.length;
  app.innerHTML = `<div class="row"><span class="timer" id="timer"></span><span class="sub" style="margin:0">Question ${T.i + 1} of ${n}</span></div>
  <div class="qnav">${T.qs.map((_, j) => `<button data-j="${j}" class="${T.ans[j] != null && T.ans[j] !== "" ? "filled" : ""} ${j === T.i ? "cur" : ""}">${j + 1}</button>`).join("")}</div>
  <div class="qcard">${qPrompt(q)}</div>
  ${T.typed ? `<input type="text" id="ti" class="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" aria-label="Your answer" value="${esc(T.ans[T.i] || "")}">` : `<div class="opts">${q.opts.map((o, j) => `<button class="ans ${T.ans[T.i] === j ? "sel" : ""}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`}
  <div class="acts" style="margin-top:14px"><button class="btn" id="pv" ${T.i ? "" : "disabled"}>Previous</button><button class="btn" id="nx" ${T.i < n - 1 ? "" : "disabled"}>Next</button><button class="btn go" id="sub">Submit test</button></div>`;
  document.querySelectorAll(".ans").forEach(b => b.onclick = () => { T.ans[T.i] = +b.dataset.j; render() });
  if (T.typed) { const ti = $("#ti"); ti.oninput = () => { T.ans[T.i] = ti.value }; ti.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); if (T.i < n - 1) { T.i++; render() } else $("#sub").focus() } }; ti.focus() }
  document.querySelectorAll(".qnav button").forEach(b => b.onclick = () => { T.i = +b.dataset.j; render() });
  $("#pv").onclick = () => { T.i--; render() };
  $("#nx").onclick = () => { T.i++; render() };
  $("#sub").onclick = () => { const left = n - T.ans.filter(x => x != null && x !== "").length; if (!left || confirm(left + " unanswered. Submit anyway?")) finish() };
  paint();
}

const terms = () => [...new Set(C.map(termOf))];