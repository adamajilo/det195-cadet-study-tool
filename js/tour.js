/*  first-run guided tour. Highlights each nav item with a short note.
   Auto-starts once per device; Inspired by C/Diaz   */
(function () {
  const KEY = "xt_tour_done";
  const STEPS = [
    { t: "Welcome to the Briefing Room", d: "A 30-second tour of where everything is. You can skip it any time." },
    { s: '#nav a[data-r="home"]', t: "Briefing", d: "Your home base. See your next test, your streak, the Daily Challenge, and every topic with its progress bar." },
    { s: '#nav a[data-r="drill"]', t: "Drill", d: "Flashcards. Start here. Cards you miss come back sooner, and cards you know come back later." },
    { s: '#nav a[data-r="test"]', t: "Test", d: "Timed practice that works like the real thing. No feedback until you submit." },
    { s: '#nav a[data-r="recite"]', t: "Recite", d: "Say the Creed, the Code of Conduct and the songs out loud, then reveal each line to check yourself." },
    { s: "#moreBtn", t: "More", d: "Leaderboard, Live quizzes, the Hangar with 3D aircraft, your study Plan, Jobs, and your Account." },
    { s: "#si", t: "Sign in", d: "Sign in with Google to keep your streak, XP and progress on every device." }
  ];

  const css = document.createElement("style");
  css.textContent = `
  #xt-tour-shield{position:fixed;inset:0;z-index:90}
  #xt-tour-spot{position:fixed;z-index:91;border:3px solid var(--accent);box-shadow:0 0 0 9999px rgba(8,14,26,.68);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}
  #xt-tour-card{position:fixed;z-index:92;width:min(340px,calc(100vw - 24px));background:var(--card);color:var(--ink);border:2px solid var(--ink);box-shadow:5px 5px 0 var(--ink);padding:16px}
  #xt-tour-card .k{margin:0 0 6px;font:600 .68rem var(--m);letter-spacing:.16em;color:var(--muted)}
  #xt-tour-card h3{margin:0 0 6px;font:700 1.3rem var(--d);text-transform:uppercase}
  #xt-tour-card p.d{margin:0 0 14px}
  #xt-tour-card .acts{justify-content:space-between}`;
  document.head.appendChild(css);

  let ui = null, list = [], i = 0;

  const usable = s => {
    if (!s.s) return true;
    const e = document.querySelector(s.s);
    return !!e && e.getBoundingClientRect().width > 0;
  };

  function place() {
    const s = list[i], spot = ui.spot, card = ui.card, vw = innerWidth, vh = innerHeight;
    const el = s.s && document.querySelector(s.s);
    if (!el) {
      spot.style.display = "none";
      ui.shield.style.background = "rgba(8,14,26,.68)";
      card.style.left = Math.max(12, (vw - card.offsetWidth) / 2) + "px";
      card.style.top = Math.max(12, (vh - card.offsetHeight) / 2) + "px";
      return;
    }
    const r = el.getBoundingClientRect();
    ui.shield.style.background = "transparent";
    Object.assign(spot.style, { display: "block", left: r.left - 6 + "px", top: r.top - 6 + "px", width: r.width + 12 + "px", height: r.height + 12 + "px" });
    const h = card.offsetHeight, w = card.offsetWidth;
    let top = r.bottom + 16 + h <= vh ? r.bottom + 16 : r.top - 16 - h;
    top = Math.min(Math.max(12, top), vh - h - 12);
    const left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), vw - w - 12);
    card.style.left = left + "px";
    card.style.top = top + "px";
  }

  function show() {
    const s = list[i], last = i === list.length - 1;
    ui.card.innerHTML = `<p class="k">STEP ${i + 1} OF ${list.length}</p><h3>${s.t}</h3><p class="d">${s.d}</p>
      <div class="acts"><button class="btn" id="xt-tour-skip" type="button">${last ? "Close" : "Skip"}</button>
      <span style="display:flex;gap:8px">${i ? '<button class="btn" id="xt-tour-back" type="button">Back</button>' : ""}<button class="btn go" id="xt-tour-next" type="button">${last ? "Done" : "Next"}</button></span></div>`;
    document.getElementById("xt-tour-skip").onclick = end;
    document.getElementById("xt-tour-next").onclick = next;
    const b = document.getElementById("xt-tour-back");
    if (b) b.onclick = () => { i--; show() };
    place();
    document.getElementById("xt-tour-next").focus();
  }

  function next() { if (i >= list.length - 1) end(); else { i++; show() } }

  function onKey(e) {
    if (e.key === "Escape") end();
    else if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft" && i) { i--; show() }
  }

  function end() {
    try { localStorage.setItem(KEY, "1") } catch (e) { }
    if (ui) { ui.shield.remove(); ui.spot.remove(); ui.card.remove(); ui = null }
    removeEventListener("resize", onResize);
    document.removeEventListener("keydown", onKey);
  }
  const onResize = () => { if (ui) place() };

  function start() {
    if (ui) return;
    list = STEPS.filter(usable);
    if (!list.length) return;
    i = 0;
    const mk = (id, tag) => { const e = document.createElement(tag || "div"); e.id = id; document.body.appendChild(e); return e };
    ui = { shield: mk("xt-tour-shield"), spot: mk("xt-tour-spot"), card: mk("xt-tour-card") };
    ui.card.setAttribute("role", "dialog");
    ui.card.setAttribute("aria-label", "Site tour");
    addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    show();
  }
  window.startTour = start;

  
  const homeBase = views.home;
  views.home = function () {
    homeBase();
    $("#app").insertAdjacentHTML("beforeend", '<p class="sub" style="margin-top:22px"><button class="tg" id="tour-again" type="button">Take the tour</button></p>');
    $("#tour-again").onclick = start;
  };

  
  let tries = 0;
  const wait = setInterval(() => {
    tries++;
    if (localStorage.getItem(KEY)) { clearInterval(wait); return }
    if (tries < 7 && !window.authInitialized) return;
    if (["xt-signin", "xt-pwa", "xt-modal", "xt-maint"].some(id => document.getElementById(id))) return;
    if (location.hash === "#live") return;
    clearInterval(wait);
    // cadets who already have progress on this device don't get the automatic tour
    if (typeof srs !== "undefined" && Object.keys(srs).length) { try { localStorage.setItem(KEY, "1") } catch (e) { } return }
    setTimeout(start, 600);
  }, 1500);
})();