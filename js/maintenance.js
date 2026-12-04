(function () {
  const FILE = "maintenance.json", POLL = 60000;
  const q = new URLSearchParams(location.search);
    if (q.has("bypass")) { q.get("bypass") === "off" ? localStorage.removeItem("xt_maint_bypass") : localStorage.setItem("xt_maint_bypass", "1") }
  const bypass = localStorage.getItem("xt_maint_bypass") === "1";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  let shown = false, timer = null;

  const css = document.createElement("style");
  css.textContent = `
  #xt-maint{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:var(--bar,#0a1830);color:var(--bar-ink,#e9edf3);font:16px/1.5 var(--b,system-ui,sans-serif)}
  #xt-maint .mb{max-width:460px;width:100%;border:2px solid var(--bar-ink,#e9edf3);padding:28px 24px;position:relative;box-shadow:inset 0 0 0 4px var(--bar,#0a1830),inset 0 0 0 5px color-mix(in srgb,var(--bar-ink,#e9edf3) 40%,transparent)}
  #xt-maint .k{margin:0 0 10px;font:700 .72rem var(--m,monospace);letter-spacing:.2em;opacity:.75}
  #xt-maint h2{margin:0 0 12px;font:700 2rem/1.1 var(--d,system-ui,sans-serif);text-transform:uppercase}
  #xt-maint p{margin:0 0 12px}
  #xt-maint .u{font:600 .85rem var(--m,monospace);letter-spacing:.06em}
  #xt-maint button{margin-top:6px;font:700 .95rem var(--d,system-ui,sans-serif);letter-spacing:.08em;text-transform:uppercase;padding:10px 20px;border:2px solid var(--bar-ink,#e9edf3);background:var(--bar-ink,#e9edf3);color:var(--bar,#0a1830);cursor:pointer}
  #xt-maint .st{position:absolute;top:-14px;right:14px;transform:rotate(4deg);background:var(--bar,#0a1830);border:2px solid #ef6b61;color:#ef6b61;font:700 .72rem var(--m,monospace);letter-spacing:.18em;padding:2px 8px}
  #xt-banner{position:sticky;top:0;z-index:60;background:#ef6b61;color:#1a0a08;text-align:center;font:700 .85rem var(--m,monospace);letter-spacing:.06em;padding:8px 14px}`;
  document.head.appendChild(css);

  const untilText = u => {
    const d = new Date(u);
    return isNaN(d) ? "" : d.toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
  const setInert = on => document.querySelectorAll("body > *:not(#xt-maint):not(script):not(style)").forEach(e => on ? e.setAttribute("inert", "") : e.removeAttribute("inert"));

  function clear() {
    const m = document.getElementById("xt-maint"), b = document.getElementById("xt-banner");
    if (m) m.remove();
    if (b) b.remove();
    setInert(false);
    document.body.style.overflow = "";
    if (shown) { shown = false; location.reload() }   
  }

  function show(c) {
    const u = c.until ? untilText(c.until) : "";
    const msg = esc(c.message || "We are making some updates. Please check back soon.");
    if (bypass || c.mode === "banner") {
      let b = document.getElementById("xt-banner");
      if (!b) { b = document.createElement("div"); b.id = "xt-banner"; b.setAttribute("role", "status"); document.body.prepend(b) }
      b.textContent = (bypass && c.mode !== "banner" ? "MAINTENANCE MODE IS ON (YOU ARE BYPASSING IT). " : "MAINTENANCE: ") + (c.message || "Some features may not work.") + (u ? " Back by " + u + "." : "");
      return;
    }
    shown = true;
    let m = document.getElementById("xt-maint");
    if (!m) {
      m = document.createElement("div"); m.id = "xt-maint";
      m.setAttribute("role", "alertdialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "xt-m-h");
      document.body.appendChild(m);
    }
    m.innerHTML = `<div class="mb"><span class="st">OFFLINE</span><p class="k">DET 195 // STATUS</p><h2 id="xt-m-h">Down for maintenance</h2><p>${msg}</p>${u ? `<p class="u">BACK BY ${esc(u.toUpperCase())}</p>` : ""}<button type="button" id="xt-m-retry">Check again</button></div>`;
    document.getElementById("xt-m-retry").onclick = check;
    setInert(true);
    document.body.style.overflow = "hidden";
    document.getElementById("xt-m-retry").focus();
  }

  async function check() {
    try {
      const r = await fetch(FILE + "?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) throw new Error("none");
      const c = await r.json();
      if (c && c.on) show(c); else clear();
    } catch (e) { clear() }   
  }

  check();
  timer = setInterval(check, POLL);
})();