(async function extrasSync() {
  try {
    const m = await fbLoad();
    if (!m) return;
    const { getApp } = m.app;
    const { getAuth } = m.auth;
    const { getFirestore, doc, setDoc, getDoc, getDocs, deleteDoc, collection, query, where, limit, serverTimestamp } = m.fs;

    await fbWait(() => getApp());
    const hApp = getApp(), hAuth = getAuth(hApp), hDb = getFirestore(hApp);

    const hashOf = s => {
      let h = 5381;
      for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
      return h.toString(36);
    };

    const context = async () => {
      const u = hAuth.currentUser;
      if (!u || u.isAnonymous) throw new Error("Sign in to report");
      return { db: hDb, uid: u.uid };
    };

    window.rpSubmit = async r => {
      const { db, uid } = await context();
      try {
        await setDoc(doc(db, "reports", uid + "_" + hashOf(r.key)), {
          key: r.key, g: r.g, q: r.q, a: r.a, type: r.type, note: (r.note || "").slice(0, 300), uid, created: serverTimestamp()
        });
        return "ok";
      } catch (e) {
        if (e && e.code === "permission-denied") return "dup";
        throw e;
      }
    };

    window.rpIsHost = async () => {
      const u = hAuth.currentUser;
      if (!u || u.isAnonymous) return false;
      try { return (await getDoc(doc(hDb, "hosts", u.uid))).exists() } catch (e) { return false }
    };

    window.rpList = async () => (await getDocs(query(collection(hDb, "reports"), limit(400)))).docs.map(d => ({ id: d.id, ...d.data() }));

    window.rpResolve = async key => {
      const s = await getDocs(query(collection(hDb, "reports"), where("key", "==", key)));
      await Promise.all(s.docs.map(d => deleteDoc(d.ref)));
    };
  } catch (err) {
    console.error("Reports failed to load:", err);
  }
})();

(async function dailySync() {
  try {
    const m = await fbLoad();
    if (!m) return;
    const { getApp } = m.app;
    const { getFirestore, doc, getDoc, setDoc } = m.fs;

    await fbWait(() => getApp());
    await fbWait(() => typeof window.dailyRecord === "function" && window.getUser);

    const db = getFirestore(getApp());
    const me = () => window.getUser && window.getUser();
    const KEEP = 120;

    const trim = g => {
      const o = {};
      Object.keys(g).sort().slice(-KEEP).forEach(k => { o[k] = g[k] });
      return o;
    };

    const merge = (a, b) => {
      const o = Object.assign({}, b);
      Object.keys(a).forEach(k => { if (!o[k] || (a[k].s || 0) > (o[k].s || 0)) o[k] = a[k] });
      return o;
    };

    const refreshHome = () => {
      const e = document.getElementById("xt-daily");
      if (e) {
        e.remove();
        if (typeof decorate === "function") decorate();
      }
    };

    const push = async g => {
      const u = me();
      if (!u) return;
      try {
        await setDoc(doc(db, "users", u.uid), { daily: JSON.stringify(trim(g || dailyGet())) }, { merge: true });
      } catch (e) { console.warn("Daily save failed", e) }
    };

    let last = 0;
    const pull = async force => {
      const u = me();
      if (!u) return;
      if (!force && Date.now() - last < 60000) return;
      last = Date.now();
      try {
        const s = await getDoc(doc(db, "users", u.uid));
        let cloud = {};
        if (s.exists() && s.data().daily) {
          try { cloud = JSON.parse(s.data().daily) || {} } catch (e) { cloud = {} }
        }
        const local = dailyGet();
        const merged = trim(merge(local, cloud));
        const text = JSON.stringify(merged);
        if (text !== JSON.stringify(local)) {
          localStorage.setItem(dKey(), text);
          refreshHome();
        }
        if (text !== JSON.stringify(cloud)) await push(merged);
      } catch (e) { console.warn("Daily load failed", e) }
    };

    const baseRecord = window.dailyRecord;
    window.dailyRecord = function (t) {
      baseRecord(t);
      push();
    };

    window.addEventListener("auth-state-changed", () => pull(true));
    document.addEventListener("visibilitychange", () => { if (!document.hidden) pull(false) });
    if (window.authInitialized && me()) pull(true);
  } catch (err) {
    console.error("Daily sync failed to load:", err);
  }
})();