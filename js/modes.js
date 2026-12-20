/* layout for drill, recite, and test */

/*  DRILL  */
const drillBase = views.drill;
views.drill = function () {
  if (D || RC) return drillBase();
  const app = $("#app");
  const t = nextTest(), sc = scopeCards(weeksFor(t), termOf(t)), all = C.filter(visible);
  const n = a => a.filter(c => box(c) > 0 && isDue(c)).length;
  const rows = [
    ["test", t.t + " set", sc.length + " cards, " + n(sc) + " due"],
    ["weak", "Weak points", all.filter(c => box(c) === 1).length + " cards you keep missing"],
    ["all", "Everything", all.length + " cards, new ones mixed in"],
    ["rec", "Photo recognition", all.filter(c => photos(c).length).length + " cards with photos"]
  ];
  app.innerHTML = `<h2 class="h">Drill</h2>
  <div class="dr-top"><div class="dr-big"><b>${n(all)}</b><span>CARDS DUE</span></div><div class="dr-info"><p class="kick">TODAY'S SORTIE</p><p class="sub">Cards you miss come back sooner. Cards you get right come back after a longer gap.</p><button class="btn go" data-s="due">Start due cards</button></div></div>
  <p class="kick dr-lbl">OTHER SETS</p>
  <div class="manifest">${rows.map((r, i) => `<button class="mrow" data-s="${r[0]}"><i>${String(i + 1).padStart(2, "0")}</i><b>${esc(r[1])}</b><span>${esc(r[2])}</span></button>`).join("")}</div>
  <p class="kick dr-lbl">SETTINGS</p>
  <div class="row"><button class="tg" id="rev" aria-pressed="${cfg.rev}">Answer first</button>${ASK_ZH ? '<button class="tg" id="zh" aria-pressed="' + cfg.zh + '">Chinese phrases</button>' : ""}<button class="tg" id="ac" aria-pressed="${cfg.ac}">Aircraft (FTP only)</button><button class="tg" id="jobs" aria-pressed="${cfg.jobs}">Career codes</button><button class="tg" id="rall">Reset all progress</button></div>`;
  document.querySelectorAll("[data-s]").forEach(b => b.onclick = () => {
    const s = b.dataset.s;
    if (s === "rec") {
      const ph = all.filter(c => photos(c).length);
      if (!ph.length) return;
      D = null; RC = { qs: shuffle(ph).slice(0, 20).map(c => buildQ(c, all, true)), i: 0, hit: 0, pick: null }; render(); return;
    }
    startDrill(s === "test" ? sc : s === "due" ? all.filter(c => box(c) > 0) : s === "weak" ? all.filter(c => box(c) === 1) : all, s === "due");
  });
  ["rev", ...(ASK_ZH ? ["zh"] : []), "ac", "jobs"].forEach(k => $("#" + k).onclick = () => { cfg[k] = !cfg[k]; saveCfg(); render() });
  $("#rall").onclick = () => { if (confirm("Reset all card progress?")) { Object.keys(srs).forEach(k => { srs[k] = Object.assign({}, srs[k], { b: 0, d: today(), t: Date.now() }) }); saveSrs(); render() } };
};

/* TEST SETUP  */
setupView = function () {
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
  const qn = Math.min(n, pool.length || n), mins = Math.round(qn * .75);
  const panel = TS.mode === "weeks"
    ? `<div class="row">${weeks.map(w => `<button class="tg" data-w="${w}" aria-pressed="${TS.weeks.has(w)}">${w ? "Week " + w : "No week"}</button>`).join("")}<button class="tg" id="clr">Clear</button></div>`
        : TS.mode === "topics"
      ? `<div class="tp-weeks">${[...new Set(tops.map(c => c.w))].map(w => `<div class="tp-wk"><span>${w ? "WK " + String(w).padStart(2, "0") : "REF"}</span><div class="tp-chips">${tops.filter(c => c.w === w).map(c => `<button class="tg" data-t="${esc(gk(c))}" aria-pressed="${TS.topics.has(gk(c))}">${esc(c.g)} <small>${vis.filter(x => gk(x) === gk(c)).length}</small></button>`).join("")}</div></div>`).join("")}</div><div class="row"><button class="tg" id="clr">Clear</button></div>`
      : `<div class="row">${sets.map(([l, cs], i) => `<button class="tg" data-s="${i}" aria-pressed="${i === TS.set}">${esc(l)} (${pk(cs).length})</button>`).join("")}</div>`;
  app.innerHTML = `<h2 class="h">Test</h2>
  <div class="te-grid"><div class="te-cfg">
  <p class="sub">No feedback until you submit, like the real thing.</p>
  <div class="srow"><span class="lbl">Format</span><div class="sgc"><button class="tg" data-f="mc" aria-pressed="${!cfg.typed}">Multiple choice</button><button class="tg" data-f="ty" aria-pressed="${!!cfg.typed}">Typed answers</button></div></div>
  ${cfg.typed ? '<p class="note">Capital letters and punctuation do not matter, but spelling does. Long answers like the Code of Conduct are left out because they are too long to type.</p>' : ""}
    <div class="srow"><span class="lbl">Questions</span><div class="sgc">${[10, 20, 30].map(x => `<button class="tg" data-n="${x}" aria-pressed="${x === n}">${x}</button>`).join("")}</div></div>
  <div class="srow"><span class="lbl">Cover</span><div class="sgc"><button class="tg" data-m="sets" aria-pressed="${TS.mode === "sets"}">Quick sets</button><button class="tg" data-m="weeks" aria-pressed="${TS.mode === "weeks"}">By week</button><button class="tg" data-m="topics" aria-pressed="${TS.mode === "topics"}">By topic</button></div></div>
  ${panel}
  </div>
  <aside class="te-sum"><p class="kick">TEST ORDER</p>
    <div class="te-n"><b>${qn}</b><span>QUESTIONS</span></div>
    <div class="te-n"><b>${mins}:00</b><span>TIME LIMIT</span></div>
    <p class="sub">${esc(label)}: ${pool.length} cards available${pool.length && pool.length < 4 ? ", need at least 4" : ""}</p>
    <button class="btn go" id="start" ${pool.length < 4 ? "disabled" : ""}>Start test</button>
  </aside></div>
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
};

/* RECITE LIST  */
const reciteBase = views.recite;
views.recite = function () {
  if (RS) return reciteBase();
  const items = R.map((r, i) => [r, i]).filter(([r]) => cfg.term === "All" || termOf(r) === cfg.term);
  const weeks = [...new Set(items.map(([r]) => r.w))].sort((a, b) => a - b);
  $("#app").innerHTML = `<h2 class="h">Recite</h2><p class="sub">Say each line out loud first, then reveal it to check yourself.</p>` +
    weeks.map(w => `<section class="rc-week"><h3>WK ${String(w).padStart(2, "0")}</h3><div class="rc-list">${items.filter(([r]) => r.w === w).map(([r, i]) => `<button class="ritem" data-i="${i}"><b>${esc(r.t)}</b><span>${r.l.length ? r.l.filter(x => x[0] !== "#").length + " lines" : "Check against the guide"}</span></button>`).join("")}</div></section>`).join("");
  document.querySelectorAll(".ritem").forEach(b => b.onclick = () => { RS = { r: R[+b.dataset.i], n: 0, hint: false }; render() });
};