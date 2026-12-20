const SPK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const AUDIO_BASE = { "Chinese": "audio/zh/", "Phonetic Alphabet": "audio/nato/" };
const slugOf = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
function audioFor(c) {
  const b = AUDIO_BASE[c.g];
  if (!b) return null;
  const s = slugOf(c.g === "Chinese" ? c.q : c.a.split("\n")[0]);
  return s ? b + s + ".mp3" : null;
}
const audioSeen = {};
const audioExists = p => {
  if (!(p in audioSeen)) audioSeen[p] = fetch(p, { method: "HEAD" }).then(r => r.ok).catch(() => false);
  return audioSeen[p];
};
const AUD = new Audio();

const hash32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
function dailyCards(date) {
  const tm = termOf(nextTest());
  const bag = C.filter(c => c.kind !== "job" && c.kind !== "ac" && c.kind !== "zh" && termOf(c) === tm).sort((a, b) => keyOf(a) < keyOf(b) ? -1 : 1);
  const r = rng(hash32(date)), out = [];
  while (out.length < 10 && bag.length) out.push(bag.splice(Math.floor(r() * bag.length), 1)[0]);
  return out;
}
const dKey = () => "wk2_daily_" + ((store.getAccount && store.getAccount()) || "guest");
const dailyGet = () => { try { return JSON.parse(localStorage.getItem(dKey()) || "{}") } catch (e) { return {} } };
function dailyStreak() {
  const g = dailyGet(); let n = 0; const d = new Date();
  if (!g[ymd(d)]) d.setDate(d.getDate() - 1);
  while (g[ymd(d)]) { n++; d.setDate(d.getDate() - 1) }
  return n;
}
function dailyRecord(t) {
  const d = today(), g = dailyGet();
  if (g[d]) return;
  g[d] = { s: t.res.filter(Boolean).length, n: t.qs.length, r: t.res.map(x => x ? 1 : 0), t: Math.round(t.used || 0) };
  localStorage.setItem(dKey(), JSON.stringify(g));
}
const finishBase = finish;
finish = function () {
  const t = T, was = t && t.done;
  finishBase();
  if (t && !was && t.done && t.label === "Daily challenge") dailyRecord(t);
};

function closeModal() { const m = document.getElementById("xt-modal"); if (m) m.remove() }
function openReport(c) {
  closeModal();
  const m = document.createElement("div");
  m.className = "modal"; m.id = "xt-modal";
  m.innerHTML = `<div class="modal-card" role="dialog" aria-label="Report a mistake"><h3>Report a mistake</h3><p class="sub" style="margin:0 0 10px">${esc(c.q)}</p><div class="chips" id="xt-types">${["Wrong answer", "Typo", "Wrong photo", "Other"].map((t, i) => `<button class="tg" data-t="${t}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div><textarea class="ti" id="xt-note" maxlength="300" rows="3" placeholder="What looks wrong? (optional)"></textarea><div class="acts" style="margin-top:12px"><button class="btn go" id="xt-send">Send</button><button class="btn" id="xt-cancel">Cancel</button></div></div>`;
  document.body.appendChild(m);
  let type = "Wrong answer";
  m.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { type = b.dataset.t; m.querySelectorAll("[data-t]").forEach(x => x.setAttribute("aria-pressed", x === b)) });
  $("#xt-cancel").onclick = closeModal;
  m.addEventListener("click", e => { if (e.target === m) closeModal() });
  $("#xt-send").onclick = async () => {
    if (!window.rpSubmit) { toast("Reporting is not available yet"); return }
    $("#xt-send").disabled = true;
    try {
      const r = await window.rpSubmit({ key: keyOf(c), g: c.g, q: c.q.slice(0, 200), a: c.a.split("\n")[0].slice(0, 200), type, note: $("#xt-note").value.trim() });
      toast(r === "ok" ? "Thanks, report sent" : "You already reported this card");
      closeModal();
    } catch (e) { console.error(e); toast("Could not send the report"); $("#xt-send").disabled = false }
  };
}

function decorateDrill() {
  if (!D || !D.q[D.i] || !document.querySelector(".flip")) return;
  const c = D.q[D.i];
  const q = document.getElementById("quit");
  if (q && !document.getElementById("xt-report")) {
    const b = document.createElement("button");
    b.className = "tg"; b.id = "xt-report"; b.type = "button"; b.textContent = "Report a mistake";
    b.onclick = () => openReport(c);
    q.parentElement.appendChild(b);
  }
  const p = audioFor(c);
  if (p && !document.getElementById("xt-speak")) audioExists(p).then(ok => {
    if (!ok || !D || D.q[D.i] !== c || document.getElementById("xt-speak")) return;
    const face = document.querySelector(cfg.rev ? ".face.front" : ".face.back");
    if (!face) return;
    const b = document.createElement("button");
    b.className = "speak"; b.id = "xt-speak"; b.type = "button"; b.setAttribute("aria-label", "Listen"); b.innerHTML = SPK;
    b.onclick = e => { e.stopPropagation(); AUD.src = p; AUD.currentTime = 0; AUD.play().catch(() => toast("Could not play the audio")) };
    face.appendChild(b);
  });
}

function decorateHome() {
  const hero = document.querySelector(".hero");
  if (!hero || document.getElementById("xt-daily")) return;
  const res = dailyGet()[today()];
  (hero.closest(".top-grid") || hero).insertAdjacentHTML("afterend", `<section class="daily" id="xt-daily"><div><p class="kick">DAILY CHALLENGE</p><b>${res ? res.s + "/" + res.n + " today" : "10 questions, the same for everyone"}</b><small>${dailyStreak()} day daily streak</small></div><div class="acts">${res ? '<button class="btn go" id="xt-daily-share">Share</button>' : ""}<button class="btn ${res ? "" : "go"}" id="xt-daily-go">${res ? "Practice again" : "Start"}</button></div></section>`);
  $("#xt-daily-go").onclick = () => {
    const cards = dailyCards(today());
    if (cards.length < 4) { toast("Not enough cards yet"); return }
    startTest(cards, cards.length, dailyGet()[today()] ? "Daily practice" : "Daily challenge");
    if (location.hash !== "#test") location.hash = "test";
  };
  const sh = $("#xt-daily-share");
  if (sh) sh.onclick = () => shareDaily(res, res.t);
}

const DAILY_START = "2026-11-30";   //date of challenge #1

function dailyShareText(g, ms) {
  const num = daysBetween(DAILY_START, today()) + 1;
  const st = dailyStreak();
  const rows = [];
  for (let i = 0; i < g.r.length; i += 10) rows.push(g.r.slice(i, i + 10).map(x => x ? "🟩" : "🟥").join(""));
  return `Det 195 Daily Challenge #${num}\n${g.s}/${g.n}${g.s === g.n ? " ICE COLD" : ""}${st >= 2 ? " 🔥 " + st + "-day streak" : ""}${ms != null ? " ⏱ " + mmss(ms) : ""}\n${rows.join("\n")}\ndet195-cadet-study-tool.site`;
}

async function shareDaily(g, ms) {
  const text = dailyShareText(g, ms);
  if (navigator.share) {
    try { await navigator.share({ text }); return }
    catch (e) { if (e && e.name === "AbortError") return }
  }
  try { await navigator.clipboard.writeText(text); toast("Copied. Paste it anywhere.") }
  catch (e) { toast("Could not copy") }
}

function decorateTest() {
  if (!T || !T.done || T.label !== "Daily challenge" || document.getElementById("xt-share")) return;
  const done = document.querySelector(".done");
  if (!done) return;
  const g = dailyGet()[today()];
  if (!g) return;
  done.insertAdjacentHTML("beforeend", '<div class="acts" style="margin-top:14px"><button class="btn go" id="xt-share">Share result</button></div>');
  $("#xt-share").onclick = () => shareDaily(g, T && T.used);
}

async function adminView() {
  const app = $("#app");
  app.innerHTML = '<h2 class="h">Mistake reports</h2><p class="note">Loading...</p>';
  const ok = window.rpIsHost ? await window.rpIsHost() : false;
  if (location.hash !== "#admin") return;
  if (!ok) { app.innerHTML = '<h2 class="h">Mistake reports</h2><p class="note">This page is for approved hosts. Sign in with a host account.</p>'; return }
  let list = [];
  try { list = await window.rpList() } catch (e) { console.error(e); app.innerHTML = '<h2 class="h">Mistake reports</h2><p class="note">Could not load the reports.</p>'; return }
  const by = {};
  list.forEach(r => { const x = by[r.key] = by[r.key] || { key: r.key, g: r.g, q: r.q, a: r.a, items: [] }; x.items.push(r) });
  const groups = Object.values(by).sort((a, b) => b.items.length - a.items.length);
  if (!groups.length) { app.innerHTML = '<h2 class="h">Mistake reports</h2><p class="note">No open reports.</p>'; return }
  app.innerHTML = `<h2 class="h">Mistake reports</h2><p class="sub">${groups.length} card${groups.length === 1 ? "" : "s"} reported, most reports first.</p>
  ${groups.map((g, i) => `<div class="week-card"><b>${esc(g.q)}</b><span class="badge">${g.items.length} report${g.items.length === 1 ? "" : "s"}</span>
  <p class="sub" style="margin:6px 0">${esc(g.g)}. Current answer: ${esc(g.a)}</p>
  <ul class="podium">${g.items.map(r => `<li><span>${esc(r.type || "Other")}</span><span class="xp" style="font-weight:500">${esc(r.note || "")}</span></li>`).join("")}</ul>
  <div class="acts" style="justify-content:flex-start;margin-top:8px"><button class="btn" data-fix="${i}">Mark fixed</button></div></div>`).join("")}`;
  document.querySelectorAll("[data-fix]").forEach(b => b.onclick = async () => {
    const g = groups[+b.dataset.fix];
    if (!confirm("Remove all reports for this card?")) return;
    try { await window.rpResolve(g.key); toast("Cleared"); adminView() } catch (e) { console.error(e); toast("Could not clear") }
  });
}
views.admin = adminView;

function zhByAnswer() {
  const m = new Map();
  C.forEach(c => { if (c.kind === "zh") m.set(c.a.split("\n")[0], c) });
  return m;
}
function decorateTestQuestion() {
  if (!T || T.done || T.typed) return;
  const q = T.qs[T.i];
  if (!q) return;
  const map = zhByAnswer();
  document.querySelectorAll(".opts .ans").forEach(btn => {
    if (btn.querySelector(".spk")) return;
    const card = map.get(q.opts[+btn.dataset.j]);
    if (!card) return;
    const p = audioFor(card);
    if (!p) return;
    audioExists(p).then(ok => {
      if (!ok || !T || T.done || T.qs[T.i] !== q || !btn.isConnected || btn.querySelector(".spk")) return;
      const s = document.createElement("span");
      s.className = "spk"; s.setAttribute("role", "button"); s.tabIndex = 0;
      s.setAttribute("aria-label", "Listen"); s.innerHTML = SPK;
      const play = e => { e.stopPropagation(); e.preventDefault(); AUD.src = p; AUD.currentTime = 0; AUD.play().catch(() => toast("Could not play the audio")) };
      s.onclick = play;
      s.onkeydown = e => { if (e.key === "Enter" || e.key === " ") play(e) };
      btn.appendChild(s);
    });
  });
}

function decorate() {
  const r = location.hash.slice(1) || "home";
  if (r === "home") decorateHome();
  else if (r === "drill") decorateDrill();
  else if (r === "test") { decorateTest(); decorateTestQuestion() }
}
(function () {
  const app = $("#app");
  if (!app) return;
  let busy = false;
  const obs = new MutationObserver(() => {
    if (busy) return;
    busy = true;
    queueMicrotask(() => { obs.disconnect(); try { decorate() } finally { obs.observe(app, { childList: true }); busy = false } });
  });
  obs.observe(app, { childList: true });
  decorate();
})();
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal() });
(function () {
  const link = document.getElementById("adminLink");
  if (!link) return;
  const check = () => { if (window.rpIsHost) window.rpIsHost().then(ok => { link.hidden = !ok }) };
  window.addEventListener("auth-state-changed", check);
  setTimeout(check, 2500);
})();


(function () {
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff ]/g, " ").replace(/\s+/g, " ").trim();
  const grams = s => { const t = s.replace(/ /g, ""), m = new Map(); for (let i = 0; i < t.length - 1; i++) { const b = t.slice(i, i + 2); m.set(b, (m.get(b) || 0) + 1) } return m };
  const dice = (a, b) => { let ta = 0, tb = 0, x = 0; a.forEach(v => { ta += v }); b.forEach(v => { tb += v }); if (!ta || !tb) return 0; a.forEach((v, k) => { if (b.has(k)) x += Math.min(v, b.get(k)) }); return 2 * x / (ta + tb) };
  const first = x => x.a.split("\n")[0];
  const memo = new Map();
  const info = v => { let i = memo.get(v); if (!i) { const n = norm(v); i = { n, g: grams(n), w: n.split(" ").length }; memo.set(v, i) } return i };
  const ratio = (a, b) => 1 - Math.min(1, Math.abs(a - b) / Math.max(a, b, 1));
  const shapeOf = v => ({ num: /\d/.test(v), acr: /^[A-Z0-9 \/\-]{2,8}$/.test(v) });
  buildQ = function (c, pool, img) {
    const right = first(c), r = info(right), rq = info(c.q), rs = shapeOf(right);
    const seen = new Set([r.n]);
    const manual = (c.d || []).filter(v => { const n = norm(v); if (!n || seen.has(n)) return false; seen.add(n); return true }).slice(0, 3);
    const cands = [];
    pool.forEach(x => {
      if (x === c) return;
      const v = first(x), i = info(v);
      if (!i.n || seen.has(i.n)) return;
      seen.add(i.n);
      const xs = shapeOf(v), xq = info(x.q);
      let s = 0.35 * dice(rq.g, xq.g)                 // answers to similar questions
        + 0.2 * dice(r.g, i.g)                    // similar-looking answers
        + 0.15 * ratio(r.n.length, i.n.length)
        + 0.05 * ratio(r.w, i.w)
        + (x.g === c.g ? 0.2 : 0) + (x.w === c.w ? 0.05 : 0)
        + Math.random() * 0.1;
      if (xs.num !== rs.num) s -= 0.3;                // number vs text is a giveaway
      if (xs.acr !== rs.acr) s -= 0.2;                // acronym vs phrase is a giveaway
      cands.push([s, v]);
    });
    cands.sort((a, b) => b[0] - a[0]);
    const need = 3 - manual.length;
    const opts = [right, ...manual, ...shuffle(cands.slice(0, 6)).slice(0, need).map(x => x[1])];
    return { c, img: !!img && photos(c).length > 0, right, opts: shuffle(opts) };
  };
})();

const SIGN_IN_REQUIRED = false;

function syncSignInPrompt() {
  const existing = document.getElementById("xt-signin");
  const user = window.getUser ? window.getUser() : null;
  const skipped = sessionStorage.getItem("xt_skip_signin") === "1";
  const wanted = window.authInitialized && !user && location.hash !== "#live" && (SIGN_IN_REQUIRED || !skipped);
  if (!wanted) { if (existing) existing.remove(); return }
  if (existing) return;
  const m = document.createElement("div");
  m.className = "modal"; m.id = "xt-signin";
  m.innerHTML = `<div class="modal-card" role="dialog" aria-label="Sign in"><h3>Sign in to save your progress</h3><p class="sub" style="margin:0 0 14px">Your streak, XP and mastered cards follow you to any device when you sign in with Google. Studying signed out keeps progress on this device only.</p><div class="acts"><button class="btn go" id="xt-signin-go">Sign in with Google</button>${SIGN_IN_REQUIRED ? "" : '<button class="btn" id="xt-signin-skip">Not now</button>'}</div></div>`;
  document.body.appendChild(m);
  $("#xt-signin-go").onclick = () => { const b = document.getElementById("si"); if (b) b.click() };
  const s = document.getElementById("xt-signin-skip");
  if (s) s.onclick = () => { sessionStorage.setItem("xt_skip_signin", "1"); m.remove() };
}
window.addEventListener("auth-state-changed", syncSignInPrompt);
window.addEventListener("hashchange", syncSignInPrompt);
syncSignInPrompt();

const HANGAR_CATS=["Fighter and attack","Bomber","Airlift and tanker","Command and intel","Special ops and rescue","Drone"];
const HG={cat:"All",open:null,mode:"3d"};
const hangarCards=()=>C.filter(c=>c.g==="Aircraft"&&c.kind==="ac");
const hangarInfo=c=>(typeof HANGAR!=="undefined"&&HANGAR[c.q])||{};
const hangarParts=c=>{const l=c.a.split("\n")[0].split(" · ");return{nick:l[0],role:l[1]||""}};
const hangarPic=c=>{const p=photos(c)[0];return p?p[0]:""};
const hangarDev=()=>location.search.includes("hotspot")||localStorage.getItem("xt_dev")==="1";
const MODEL_VIEWER_SRC="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
let modelViewerLoad=null;
 
function loadModelViewer(){
  if(window.customElements&&customElements.get("model-viewer"))return Promise.resolve();
  if(!modelViewerLoad)modelViewerLoad=new Promise((resolve,reject)=>{
    const s=document.createElement("script");
    s.type="module";
    s.src=MODEL_VIEWER_SRC;
    s.onload=resolve;
    s.onerror=()=>{modelViewerLoad=null;reject(new Error("model-viewer failed to load"))};
    document.head.appendChild(s);
  });
  return modelViewerLoad;
}
 
function hangarLink(url,text){return`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`}
function hangarCredit(info){
  const k=info.credit;
  if(!k)return"";
  return`<p class="hg-credit">3D model: ${hangarLink(k.src,k.t)} by ${esc(k.by)}, ${hangarLink(k.licUrl,k.lic)}. Changes made: file compressed and textures resized.</p>`;
}
 
function hangarMedia(c,info,src){
  const photo=src?`<img class="hg-hero" src="${esc(src)}" alt="${esc(c.q)}">`:"";
  if(!info.model)return photo;
  const tabs=`<div class="row hg-tabs"><button class="tg" data-hm="3d" aria-pressed="${HG.mode==="3d"}">3D</button><button class="tg" data-hm="photo" aria-pressed="${HG.mode==="photo"}">Photo</button></div>`;
  if(HG.mode==="photo")return tabs+photo;
  const spots=(info.spots||[]).map((s,k)=>`<button class="hg-spot" slot="hotspot-${k}" data-position="${esc(s.p)}" data-normal="${esc(s.n||"0 1 0")}" data-visibility-attribute="visible" data-k="${k}" aria-label="${esc(s.t||"Detail")}"></button>`).join("");
  return tabs+`<div class="hg-3d"><div class="hg-loading" id="hg-loading">Loading 3D model...</div><model-viewer class="hg-mv" id="hg-mv" src="${esc(info.model)}" alt="${esc(c.q)} 3D model" camera-controls touch-action="pan-y"${hangarDev()?"":' auto-rotate auto-rotate-delay="2500"'} shadow-intensity="1" interpolation-decay="100"${src?` poster="${esc(src)}"`:""}${info.orbit?` camera-orbit="${esc(info.orbit)}"`:""}>${spots}</model-viewer><div class="hg-callout" id="hg-callout" hidden></div></div>${hangarCredit(info)}`;
}
 
const hgNums=s=>String(s||"").trim().split(/\s+/).map(v=>parseFloat(v)||0);
function hangarFocus(mv,s){
  const [px,py,pz]=hgNums(s.p),[nx,ny,nz]=hgNums(s.n||"0 1 0");
  const len=Math.hypot(nx,ny,nz)||1;
  const theta=Math.atan2(nx,nz)*180/Math.PI;
  const phi=Math.min(150,Math.max(25,Math.acos(Math.max(-1,Math.min(1,ny/len)))*180/Math.PI));
  mv.removeAttribute("auto-rotate");
  mv.cameraTarget=`${px}m ${py}m ${pz}m`;
  mv.cameraOrbit=`${theta.toFixed(1)}deg ${phi.toFixed(1)}deg 45%`;
}
function hangarReset(mv,info){
  mv.cameraTarget="auto auto auto";
  mv.cameraOrbit=info.orbit||"auto auto auto";
  if(!hangarDev())mv.setAttribute("auto-rotate","");
}

function hangarMount(info){
  const mv=document.getElementById("hg-mv");
  if(!mv)return;
  const box=document.getElementById("hg-callout");
  const fail=()=>{
    if(HG.mode!=="3d"||HG.open===null)return;
    HG.mode="photo";
    toast("3D view could not load");
    hangarView();
  };
  loadModelViewer().catch(fail);
  mv.addEventListener("load",()=>{const l=document.getElementById("hg-loading");if(l)l.remove()});
  mv.addEventListener("error",fail);
  const spots=info.spots||[];
    mv.querySelectorAll(".hg-spot").forEach(b=>b.onclick=()=>{
    const s=spots[+b.dataset.k]||{};
    mv.querySelectorAll(".hg-spot").forEach(x=>x.classList.toggle("on",x===b));
    box.hidden=false;
    box.innerHTML=`<button class="hg-x" aria-label="Close">×</button><b>${esc(s.t||"")}</b><p>${esc(s.d||"")}</p>`;
    hangarFocus(mv,s);
    box.querySelector(".hg-x").onclick=()=>{box.hidden=true;b.classList.remove("on");hangarReset(mv,info)};
  });
  if(hangarDev())mv.addEventListener("click",e=>{
    if(e.target.closest&&e.target.closest(".hg-spot"))return;
    const hit=mv.positionAndNormalFromPoint(e.clientX,e.clientY);
    if(!hit)return;
    const line='{ p: "'+hit.position.toString()+'", n: "'+hit.normal.toString()+'", t: "", d: "" },';
    console.log(line);
    if(navigator.clipboard)navigator.clipboard.writeText(line).catch(()=>{});
    toast("Spot copied to the clipboard");
  });
}
 
function hangarDetail(all,list){
  const c=all.find(x=>x.q===HG.open);
  if(!c){HG.open=null;hangarView();return}
  const i=list.findIndex(x=>x.q===c.q),p=hangarParts(c),info=hangarInfo(c),src=hangarPic(c);
  const facts=[["Role",p.role],["Built by",info.mfr],["First flight",info.first],["Crew",info.crew]].filter(f=>f[1]);
  $("#app").innerHTML=`<div class="hg-detail">${hangarMedia(c,info,src)}<h2 class="h">${esc(c.q)}</h2><p class="sub">${esc(p.nick)}</p><div class="hg-facts">${facts.map(f=>`<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join("")}</div>${info.fact?`<div class="qcard hg-fact"><p class="kick">DID YOU KNOW</p><p>${esc(info.fact)}</p></div>`:""}${info.note?`<p class="sub">${esc(info.note)}</p>`:""}<div class="acts" style="margin-top:14px"><button class="btn" id="hg-prev" ${i>0?"":"disabled"}>Previous</button><button class="btn" id="hg-next" ${i>=0&&i<list.length-1?"":"disabled"}>Next</button><button class="btn go" id="hg-back">All aircraft</button></div><div class="row"><button class="tg" id="hg-report" type="button">Report a mistake</button></div></div>`;
  document.querySelectorAll("[data-hm]").forEach(b=>b.onclick=()=>{HG.mode=b.dataset.hm;hangarView()});
  $("#hg-prev").onclick=()=>{HG.open=list[i-1].q;hangarView();window.scrollTo(0,0)};
  $("#hg-next").onclick=()=>{HG.open=list[i+1].q;hangarView();window.scrollTo(0,0)};
  $("#hg-back").onclick=()=>{HG.open=null;hangarView()};
  $("#hg-report").onclick=()=>openReport(c);
  if(info.model&&HG.mode==="3d")hangarMount(info);
}
 
function hangarView(){
  const app=$("#app");
  const all=hangarCards();
  const list=all.filter(c=>HG.cat==="All"||hangarInfo(c).cat===HG.cat);
  if(HG.open!==null){hangarDetail(all,list);return}
  const credited=all.filter(c=>hangarInfo(c).credit);
  const credits=credited.length?`<details class="det"><summary>3D model credits</summary><ul class="hg-credits">${credited.map(c=>{const k=hangarInfo(c).credit;return`<li>${esc(c.q)}: ${hangarLink(k.src,k.t)} by ${esc(k.by)}, ${hangarLink(k.licUrl,k.lic)}</li>`}).join("")}</ul><p class="sub">Models were compressed and textures resized for this app.</p></details>`:"";
  app.innerHTML=`<h2 class="h">Hangar</h2><p class="sub">${all.length} aircraft flown by the Air Force. Tap one to see its facts.</p>
  <div class="row"><button class="tg" data-hc="All" aria-pressed="${HG.cat==="All"}">All</button>${HANGAR_CATS.map(k=>`<button class="tg" data-hc="${esc(k)}" aria-pressed="${HG.cat===k}">${esc(k)}</button>`).join("")}</div>
  <div class="hg-grid">${list.map(c=>{const p=hangarParts(c),src=hangarPic(c);return`<button class="hg-card" data-hq="${esc(c.q)}">${src?`<img src="${esc(src)}" alt="" loading="lazy">`:'<span class="hg-noimg"></span>'}<b>${esc(c.q)}</b><span class="hg-nick">${esc(p.nick)}</span></button>`}).join("")}</div>
  <div class="acts" style="margin-top:18px"><button class="btn go" id="hg-quiz">Name that aircraft</button><button class="btn" id="hg-quiz3d">3D challenge</button></div>${credits}`;
  document.querySelectorAll("[data-hc]").forEach(b=>b.onclick=()=>{HG.cat=b.dataset.hc;hangarView()});
  document.querySelectorAll("[data-hq]").forEach(b=>b.onclick=()=>{HG.open=b.dataset.hq;hangarView();window.scrollTo(0,0)});
  $("#hg-quiz").onclick=()=>{
    const pool=all.filter(c=>photos(c).length);
    if(pool.length<4){toast("Not enough aircraft photos");return}
    D=null;
    RC={qs:shuffle(pool).slice(0,10).map(c=>buildQ(c,pool,true)),i:0,hit:0,pick:null};
    if(location.hash!=="#drill")location.hash="drill";else render();
  };
  $("#hg-quiz3d").onclick=hangar3dQuiz;
}
 function hangar3dQuiz(){
  const all=hangarCards();
const uses={};
all.forEach(c=>{const m=hangarInfo(c).model;if(m)uses[m]=(uses[m]||0)+1});
const pool=all.filter(c=>{const m=hangarInfo(c).model;return m&&uses[m]===1});
  if(pool.length<4){toast("Not enough 3D models yet");return}
  const qs=shuffle(pool).slice(0,10).map(c=>{
    const cat=hangarInfo(c).cat;
    const near=shuffle(all.filter(x=>x!==c&&hangarInfo(x).cat===cat));
    const rest=shuffle(all.filter(x=>x!==c&&hangarInfo(x).cat!==cat));
    const opts=[c.q,...[...near,...rest].slice(0,3).map(x=>x.q)];
    return{c,mv:hangarInfo(c).model,orbit:`${Math.floor(Math.random()*360)}deg ${60+Math.floor(Math.random()*30)}deg auto`,right:c.q,opts:shuffle(opts)};
  });
  loadModelViewer().catch(()=>{});
  D=null;RC={qs,i:0,hit:0,pick:null};
  if(location.hash!=="#drill")location.hash="drill";else render();
}
views.hangar=hangarView;
window.addEventListener("hashchange",()=>{if(location.hash!=="#hangar")HG.open=null});
 


 
 
const PWA_KEY="xt_pwa";
const PWA_SHARE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M5 12v8h14v-8"/></svg>';
let pwaEvent=null,pwaReady=false;
 
function pwaState(){
  try{return Object.assign({visits:0,hideUntil:0,done:false},JSON.parse(localStorage.getItem(PWA_KEY)||"{}"))}
  catch(e){return{visits:0,hideUntil:0,done:false}}
}
function pwaSave(s){try{localStorage.setItem(PWA_KEY,JSON.stringify(s))}catch(e){}}
const pwaStandalone=()=>window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
const pwaIos=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const pwaIosSafari=()=>pwaIos()&&/safari/i.test(navigator.userAgent)&&!/crios|fxios|edgios|opios|gsa/i.test(navigator.userAgent);
function pwaClose(){const m=document.getElementById("xt-pwa");if(m)m.remove()}
function pwaSnooze(days){const s=pwaState();s.hideUntil=Date.now()+days*864e5;pwaSave(s);pwaClose()}
function pwaDone(){const s=pwaState();s.done=true;pwaSave(s);pwaClose()}
 
function pwaOpen(){
  pwaClose();
  const m=document.createElement("div");
  m.className="modal";m.id="xt-pwa";
  const canInstall=!!pwaEvent;
  let body;
  if(canInstall)body="<p>Install it in one tap. It opens full screen like an app, and your cards still open without a signal.</p>";
  else if(pwaIos())body=`<p>Open it like an app, full screen, from your home screen.</p><ol class="pwa-steps"><li>Tap the Share button ${PWA_SHARE} ${pwaIosSafari()?"at the bottom of Safari":"in your browser"}.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>${pwaIosSafari()?"":'<p class="sub" style="margin:0 0 10px">If you do not see Add to Home Screen, open this page in Safari and try again.</p>'}`;
  else body='<p>Open it like an app, full screen.</p><ol class="pwa-steps"><li>Open your browser menu.</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm.</li></ol>';
  m.innerHTML=`<div class="modal-card" role="dialog" aria-label="Add to home screen"><h3>Add the Briefing Room to your home screen</h3>${body}<div class="acts" style="margin-top:12px">${canInstall?'<button class="btn go" id="xt-pwa-go">Install</button>':'<button class="btn go" id="xt-pwa-ok">Got it</button>'}<button class="btn" id="xt-pwa-later">Not now</button></div><p style="margin:12px 0 0;text-align:center"><button class="tg" id="xt-pwa-never">Do not show again</button></p></div>`;
  document.body.appendChild(m);
  const go=document.getElementById("xt-pwa-go");
  if(go)go.onclick=async()=>{
    const ev=pwaEvent;
    pwaEvent=null;
    try{ev.prompt();const r=await ev.userChoice;if(r&&r.outcome==="accepted")pwaDone();else pwaSnooze(14)}
    catch(e){pwaSnooze(14)}
  };
  const ok=document.getElementById("xt-pwa-ok");
  if(ok)ok.onclick=()=>pwaSnooze(30);
  document.getElementById("xt-pwa-later").onclick=()=>pwaSnooze(14);
  document.getElementById("xt-pwa-never").onclick=pwaDone;
}
 
function pwaMaybeShow(force){
  if(document.getElementById("xt-pwa")||pwaStandalone())return;
  if(!force){
    const s=pwaState();
    if(!pwaReady||s.done||Date.now()<s.hideUntil||s.visits<2)return;
    if(!pwaEvent&&!pwaIos())return;
    if(document.getElementById("xt-signin")||document.getElementById("xt-modal"))return;
    if(location.hash==="#live"||(location.hash==="#test"&&typeof T!=="undefined"&&T&&!T.done))return;
  }
  pwaOpen();
}
 
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();pwaEvent=e;pwaMaybeShow(false)});
window.addEventListener("appinstalled",pwaDone);
window.addEventListener("auth-state-changed",()=>setTimeout(()=>pwaMaybeShow(false),4000));
(function(){
  const s=pwaState();
  if(!sessionStorage.getItem("xt_pwa_seen")){sessionStorage.setItem("xt_pwa_seen","1");s.visits++;pwaSave(s)}
  setTimeout(()=>{pwaReady=true;pwaMaybeShow(false)},8000);
})();
 
const pwaAccountBase=views.account;
views.account=function(){
  pwaAccountBase();
  const g=document.querySelector(".account-grid");
  if(!g||pwaStandalone()||document.getElementById("xt-pwa-card"))return;
  g.insertAdjacentHTML("beforeend",'<div class="qcard" id="xt-pwa-card" style="margin:0;text-align:left;align-items:stretch;"><h3 style="margin-top:0;font:700 1.2rem var(--d);">Add to home screen</h3><p class="sub" style="margin:0 0 12px">Open the Briefing Room like an app, with no browser bars.</p><div class="acts" style="justify-content:flex-start;"><button class="btn go" id="xt-pwa-open">Show me how</button></div></div>');
  document.getElementById("xt-pwa-open").onclick=()=>pwaMaybeShow(true);
};
 
(function(){
  const btn=document.getElementById("moreBtn"),menu=document.getElementById("moreMenu");
  if(!btn||!menu)return;
  btn.setAttribute("aria-haspopup","true");
  btn.setAttribute("aria-expanded","false");
  new MutationObserver(()=>btn.setAttribute("aria-expanded",menu.classList.contains("show")?"true":"false")).observe(menu,{attributes:true,attributeFilter:["class"]});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("show")){menu.classList.remove("show");btn.focus()}});
  const hangar=menu.querySelector('a[data-r="hangar"]');
  const fresh=()=>hangar&&!localStorage.getItem("xt_seen_hangar");
  const sync=()=>{
    const r=location.hash.slice(1)||"home";
    if(r==="hangar"&&hangar){try{localStorage.setItem("xt_seen_hangar","1")}catch(e){}}
    btn.classList.toggle("on",!!menu.querySelector('a[data-r="'+r+'"]'));
    if(hangar)hangar.classList.toggle("new",!!fresh());
    btn.classList.toggle("dot",!!fresh());
  };
  window.addEventListener("hashchange",sync);
  sync();
})();
