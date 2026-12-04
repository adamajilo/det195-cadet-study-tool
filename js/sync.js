(async function initSync() {
  const fb = window.FIREBASE_CONFIG;

  if (!fb || !fb.apiKey || String(fb.apiKey).startsWith("YOUR")) {
    console.warn("Firebase config missing or invalid.");
    return;
  }

  try {
    const V = "10.12.2";
    const base = `https://www.gstatic.com/firebasejs/${V}/`;

    const [
      { initializeApp },
      {
        getAuth,
        onAuthStateChanged,
        GoogleAuthProvider,
        signInWithPopup,
        signOut,
        updateProfile
      },
      {
        getFirestore,
        doc,
        setDoc,
        collection,
        query,
        where,
        orderBy,
        limit,
        getDocs,
        getDoc
      }
    ] = await Promise.all([
      import(base + "firebase-app.js"),
      import(base + "firebase-auth.js"),
      import(base + "firebase-firestore.js")
    ]);

    const app = initializeApp(fb);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const box = document.getElementById("acct");

    let user = null;
    let timer = null;
    let busy = false;
    let again = false;

    const localDate = d =>
      d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");

    const getCurrentWeekId = () => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - d.getDay());
      return localDate(d);
    };

    window.getCurrentWeekId = getCurrentWeekId;

    const parseStored = (value, fallback) => {
      if (value == null || value === "") return fallback;

      if (typeof value === "string") {
        try {
          return JSON.parse(value);
        } catch {
          return fallback;
        }
      }

      return value;
    };

    const getLocalProgress = () => ({
      srs: store.get("wk2_srs", {}),
      days: store.get("wk2_days", []),
      tests: store.get("wk2_tests", []),
      xp: store.get("wk2_xp", {
        weekId: getCurrentWeekId(),
        xp: 0
      }),
      totalXp: Math.max(
        0,
        Number(store.get("wk2_total_xp", 0)) || 0
      )
    });

    const getMetrics = () => {
      const cards = typeof C !== "undefined"
        ? C.filter(c =>
          typeof baseVis === "function" &&
          baseVis(c) &&
          c.kind !== "job"
        )
        : [];

      const masteredCount = typeof mastered === "function"
        ? cards.filter(mastered).length
        : 0;

      const currentStreak = typeof streak === "function"
        ? streak()
        : 0;

      const weekId = getCurrentWeekId();
      const savedXp = store.get("wk2_xp", {
        weekId,
        xp: 0
      });

      return {
        masteredCount,
        currentStreak,
        weekId,
        weeklyXp: savedXp.weekId === weekId
          ? Math.max(0, Number(savedXp.xp) || 0)
          : 0,
        weeklyXpAt: savedXp.weekId === weekId
          ? Math.max(0, Number(savedXp.xpAt) || 0)
          : 0,
        totalXp: Math.max(
          0,
          Number(store.get("wk2_total_xp", 0)) || 0
        )
      };
    };

    const paint = () => {
      if (!box) return;

      box.innerHTML = user
        ? `<div class="acct-user">
            <a href="#account" class="user-link">
              ${user.photoURL
          ? `<img src="${esc(user.photoURL)}" class="acct-avatar" alt="">`
          : ""}
              <span>${esc(user.displayName || user.email?.split("@")[0] || "Cadet")}</span>
            </a>
            <button class="tg" id="so">Sign out</button>
          </div>`
        : '<button class="tg" id="si">Sign in with Google</button>';

      const si = document.getElementById("si");
      const so = document.getElementById("so");

      if (si) {
        si.onclick = () =>
          signInWithPopup(auth, new GoogleAuthProvider())
            .catch(err => {
              console.error("Sign-in error:", err);
              toast("Sign-in failed. Please try again.");
            });
      }

      if (so) {
        so.onclick = () =>
          signOut(auth).then(() => toast("Signed out."));
      }
    };

    const pushPrivateProgress = async () => {
      if (!user) return;

      const progress = getLocalProgress();

      await setDoc(doc(db, "users", user.uid), {
        srs: JSON.stringify(progress.srs),
        days: progress.days,
        tests: JSON.stringify(progress.tests),
        xp: progress.xp,
        totalXp: progress.totalXp,
        updated: Date.now()
      }, { merge: true });
    };

    const pushPublicProfile = async () => {
      if (!user) return;
      if (window.isListed && !window.isListed()) return;
      const metrics = getMetrics();

      await setDoc(doc(db, "publicProfiles", user.uid), {
        displayName: user.displayName || user.email?.split("@")[0] || "Cadet",
        photoURL: user.photoURL || "",
        mastered: metrics.masteredCount,
        streak: metrics.currentStreak,
        totalXp: metrics.totalXp,
        weekly: {
          weekId: metrics.weekId,
          xp: metrics.weeklyXp,
          xpAt: metrics.weeklyXpAt,
          ...(window.flightFields ? window.flightFields() : {}),
        },
        updated: Date.now()
      }, { merge: true });
    };

    const mergeWeeklyXp = cloudXp => {
      if (!cloudXp || !cloudXp.weekId) return;

      const currentWeek = getCurrentWeekId();

      if (cloudXp.weekId !== currentWeek) return;

      const localXp = store.get("wk2_xp", {
        weekId: currentWeek,
        xp: 0
      });

      const localValue = localXp.weekId === currentWeek
        ? Math.max(0, Number(localXp.xp) || 0)
        : 0;

      const localAt = localXp.weekId === currentWeek
        ? Math.max(0, Number(localXp.xpAt) || 0)
        : 0;

      const cloudValue = Math.max(0, Number(cloudXp.xp) || 0);
      const cloudAt = Math.max(0, Number(cloudXp.xpAt) || 0);
      const merged = Math.max(localValue, cloudValue);

      // Keep the timestamp belonging to the higher XP total.
      // If totals tie, keep the earliest known time that total was reached.
      let mergedAt = localAt;

      if (cloudValue > localValue) {
        mergedAt = cloudAt;
      } else if (cloudValue === localValue && cloudAt > 0) {
        mergedAt = localAt > 0
          ? Math.min(localAt, cloudAt)
          : cloudAt;
      }

      if (
        localXp.weekId !== currentWeek ||
        localValue !== merged ||
        localAt !== mergedAt
      ) {
        store.set("wk2_xp", {
          weekId: currentWeek,
          xp: merged,
          xpAt: mergedAt
        });
      }
    };

    const mergeTotalXp = cloudTotalXp => {
      const local = Math.max(
        0,
        Number(store.get("wk2_total_xp", 0)) || 0
      );

      const cloud = Math.max(
        0,
        Number(cloudTotalXp) || 0
      );

      const merged = Math.max(local, cloud);

      if (merged !== local) {
        store.set("wk2_total_xp", merged);
      }
    };

    async function sync() {
      if (!user) return false;

      if (busy) {
        again = true;
        return false;
      }

      busy = true;
      let ok = false;

      try {
        const privateRef = doc(db, "users", user.uid);
        const publicRef = doc(db, "publicProfiles", user.uid);

        const privateSnap = await getDoc(privateRef);

        if (privateSnap.exists()) {
          const data = privateSnap.data();

          if (typeof mergeProgress === "function") {
            const changed = mergeProgress({
              srs: parseStored(data.srs, {}),
              days: data.days || [],
              tests: parseStored(data.tests, []),
              xp: data.xp || null
            });

            if (changed && typeof render === "function") {
              render();
            }
          }

          mergeWeeklyXp(data.xp);
          mergeTotalXp(data.totalXp);
        }

        const publicSnap = await getDoc(publicRef);

        if (publicSnap.exists()) {
          const publicData = publicSnap.data();

          mergeWeeklyXp(publicData.weekly);
          mergeTotalXp(publicData.totalXp);
        }

        await pushPrivateProgress();
        await pushPublicProfile();

        ok = true;
      } catch (err) {
        console.error("Sync failed:", err);
      } finally {
        busy = false;

        if (again) {
          again = false;
          sync();
        }
      }

      return ok;
    }

    window.updateUserProfile = async (newName, newPhoto) => {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        toast("No active user session");
        return false;
      }

      try {
        await updateProfile(currentUser, {
          displayName: newName,
          photoURL: newPhoto || null
        });

        user = auth.currentUser;

        await pushPublicProfile();
        paint();

        toast("Profile updated!");
        return true;
      } catch (err) {
        console.error("Profile update failed:", err);
        toast("Could not update profile. Please try again.");
        return false;
      }
    };

    window.fetchWeeklyLeaderboard = async () => {
      const weekId = getCurrentWeekId();

      const q = query(
        collection(db, "publicProfiles"),
        where("weekly.weekId", "==", weekId),
        orderBy("weekly.xp", "desc"),
        limit(25)
      );

      const snapshot = await getDocs(q);

      return snapshot.docs.map(docSnap => {
        const data = docSnap.data();

        return {
          id: docSnap.id,
          name: data.displayName || "Anonymous Cadet",
          photo: data.photoURL || "",
          xpWeekly: Number(data.weekly?.xp) || 0,
          xpAt: Number(data.weekly?.xpAt) || 0,
          totalXp: Number(data.totalXp) || 0,
          mastered: Number(data.mastered) || 0,
          streak: Number(data.streak) || 0
        };
      });
    };

    window.fetchUserProfile = async userId => {
      const snap = await getDoc(
        doc(db, "publicProfiles", userId)
      );

      return snap.exists() ? snap.data() : null;
    };

    window.getUser = () => auth.currentUser;

    window.queueSync = () => {
      if (!user) return;

      clearTimeout(timer);
      timer = setTimeout(sync, 1500);
    };

    onAuthStateChanged(auth, async currentUser => {
      user = currentUser;

      if (typeof window.activateAccountStorage === "function") {
        window.activateAccountStorage(currentUser?.uid || null);
      }

      window.authInitialized = true;

      paint();

      window.dispatchEvent(new Event("auth-state-changed"));

      if (user) {
        const ok = await sync();

        if (ok) toast("Progress synced");
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && user) sync();
    });

    paint();

  } catch (err) {
    console.error("Firebase failed to load:", err);
  }
})();